import { useState } from 'react'

export function CopyableId({ id }: { id: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(id)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button
      onClick={copy}
      title="Click to copy"
      className="font-mono text-label-md text-font-secondary hover:text-primary transition-colors"
    >
      {copied ? <span className="text-success">Copied!</span> : id}
    </button>
  )
}
