import type { TWorkflowEdge, TWorkflowLooseEdge, TWorkflowNode } from '@/features/agent/workflow/types/agent-workflow.types'

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

async function resourceToDataUrl(value: string, baseUrl: string) {
  const normalized = value.trim().replace(/^['"]|['"]$/g, '')
  if (!normalized || normalized.startsWith('data:') || normalized.startsWith('blob:') || normalized.startsWith('#')) return normalized

  try {
    const response = await fetch(new URL(normalized, baseUrl))
    if (!response.ok) return normalized
    return await blobToDataUrl(await response.blob())
  } catch {
    return normalized
  }
}

async function inlineCssResources(css: string, baseUrl: string) {
  const matches = Array.from(css.matchAll(/url\(([^)]+)\)/g))
  const replacements = new Map<string, string>()

  await Promise.all(matches.map(async ([fullMatch, rawUrl]) => {
    if (replacements.has(fullMatch)) return
    const dataUrl = await resourceToDataUrl(rawUrl, baseUrl)
    replacements.set(fullMatch, `url("${dataUrl}")`)
  }))

  let result = css
  replacements.forEach((replacement, original) => {
    result = result.replaceAll(original, replacement)
  })
  return result
}

async function collectDocumentCss() {
  const blocks = await Promise.all(Array.from(document.styleSheets).map(async (sheet) => {
    const baseUrl = sheet.href ?? document.baseURI
    try {
      const css = Array.from(sheet.cssRules).map((rule) => rule.cssText).join('\n')
      return inlineCssResources(css, baseUrl)
    } catch {
      if (!sheet.href) return ''
      try {
        const response = await fetch(sheet.href)
        if (!response.ok) return ''
        return inlineCssResources(await response.text(), baseUrl)
      } catch {
        return ''
      }
    }
  }))

  return blocks.join('\n')
}

async function collectDocumentScripts() {
  const scriptElements = Array.from(document.scripts)
  const knownUrls = new Set(scriptElements.map((script) => script.src).filter(Boolean))
  const loadedChunkUrls = performance.getEntriesByType('resource')
    .map((entry) => entry.name)
    .filter((url) => /\.js(?:\?|$)/.test(url) && !url.includes('hot-update') && !knownUrls.has(url))
  const sources = [
    ...scriptElements.map((script) => ({ url: script.src, type: script.type, content: script.textContent ?? '' })),
    ...loadedChunkUrls.map((url) => ({ url, type: '', content: '' })),
  ]

  return Promise.all(sources.map(async (source) => {
    if (!source.url) return { type: source.type, content: source.content }
    try {
      const response = await fetch(source.url, { cache: 'no-store' })
      if (!response.ok) return null
      return { type: source.type, content: await response.text() }
    } catch {
      return null
    }
  }))
}

function copyFormState(source: Document, clone: Document) {
  const sourceFields = source.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select')
  const clonedFields = clone.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select')

  sourceFields.forEach((field, index) => {
    const clonedField = clonedFields[index]
    if (!clonedField) return
    if (field instanceof HTMLInputElement && clonedField instanceof HTMLInputElement) {
      clonedField.setAttribute('value', field.value)
      if (field.checked) clonedField.setAttribute('checked', '')
      else clonedField.removeAttribute('checked')
    } else if (field instanceof HTMLTextAreaElement && clonedField instanceof HTMLTextAreaElement) {
      clonedField.textContent = field.value
    } else if (field instanceof HTMLSelectElement && clonedField instanceof HTMLSelectElement) {
      Array.from(clonedField.options).forEach((option, optionIndex) => {
        if (optionIndex === field.selectedIndex) option.setAttribute('selected', '')
        else option.removeAttribute('selected')
      })
    }
  })
}

async function inlineElementAssets(clone: Document) {
  const assetAttributes = ['src', 'poster'] as const
  const elements = Array.from(clone.querySelectorAll<HTMLElement>('[src], [poster]'))

  await Promise.all(elements.map(async (element) => {
    await Promise.all(assetAttributes.map(async (attribute) => {
      const value = element.getAttribute(attribute)
      if (!value) return
      element.setAttribute(attribute, await resourceToDataUrl(value, document.baseURI))
    }))
    element.removeAttribute('srcset')
  }))
}

export async function exportWorkflowHtml(nodes: TWorkflowNode[], edges: TWorkflowEdge[], looseEdges: TWorkflowLooseEdge[]) {
  const scripts = await collectDocumentScripts()
  const clonedRoot = document.documentElement.cloneNode(true) as HTMLElement
  const exportDocument = document.implementation.createHTMLDocument('Event Console — Agent')
  exportDocument.replaceChild(clonedRoot, exportDocument.documentElement)
  copyFormState(document, exportDocument)

  exportDocument.querySelectorAll('script, link[rel="stylesheet"], style, [data-export-control]').forEach((element) => element.remove())
  exportDocument.querySelectorAll('[data-radix-popper-content-wrapper]').forEach((element) => element.remove())
  await inlineElementAssets(exportDocument)

  const style = exportDocument.createElement('style')
  style.setAttribute('data-event-console-export', 'true')
  style.textContent = `${await collectDocumentCss()}
html,body{min-width:1280px;min-height:100%;margin:0}
body{overflow:auto}
button,a,input,select,textarea{font:inherit}`
  exportDocument.head.appendChild(style)

  const meta = exportDocument.createElement('meta')
  meta.setAttribute('name', 'generator')
  meta.setAttribute('content', 'Event Console Design Export')
  exportDocument.head.appendChild(meta)

  const runtimeState = JSON.stringify({ nodes, edges, looseEdges }).replaceAll('<', '\\u003c')
  const prelude = exportDocument.createElement('script')
  prelude.textContent = `globalThis.__EVENT_CONSOLE_EXPORT__=true;globalThis.__EVENT_CONSOLE_WORKFLOW__=${runtimeState};if(location.hash!="#/agent")location.hash="/agent";`
  exportDocument.body.appendChild(prelude)

  scripts.forEach((scriptSource) => {
    if (!scriptSource?.content) return
    const script = exportDocument.createElement('script')
    if (scriptSource.type) script.type = scriptSource.type
    const interactiveSource = scriptSource.content
      .replace(/\(0,([\w$]+)\.createBrowserRouter\)\(\[/g, '(0,$1.createHashRouter)([')
      .replace(/\.createBrowserRouter\)\(\[/g, '.createHashRouter)([')
      .replaceAll('</script', '<\\/script')
    if (/\.createBrowserRouter\)\(\[/.test(interactiveSource)) {
      throw new Error('Router bundle tidak dapat dikonversi untuk mode HTML standalone.')
    }
    script.textContent = interactiveSource
    exportDocument.body.appendChild(script)
  })

  const html = `<!doctype html>\n${exportDocument.documentElement.outerHTML}`
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'event-console-agent-interactive.html'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
