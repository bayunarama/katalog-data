import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import styled from 'styled-components'

import { Button } from '@/components/ui/button'
import { PerfectScrollArea } from '@/components/wrappers/PerfectScrollArea'
import { AddNodeMenu } from '@/features/agent/workflow/components/AddNodeMenu'
import { NodeEditorDialog } from '@/features/agent/workflow/components/NodeEditorDialog'
import { OrchestratorChatPanel } from '@/features/agent/workflow/components/OrchestratorChatPanel'
import { WorkflowNode } from '@/features/agent/workflow/components/WorkflowNode'
import { useAgentWorkflowStore } from '@/features/agent/workflow/store/useAgentWorkflowStore'
import type { TWorkflowNodeColor } from '@/features/agent/workflow/types/agent-workflow.types'
import { exportWorkflowHtml } from '@/features/agent/workflow/utils/exportWorkflowHtml'
import { cn } from '@/utils/cn'

const MIN_ZOOM = 0.35
const MAX_ZOOM = 2
const ZOOM_BUTTON_FACTOR = 1.2
const FALLBACK_NODE_SIZE = { width: 256, height: 176 }
const EDGE_OVERLAP = 6
const CONNECTION_SNAP_RADIUS = 96
const WORKSPACE_TABS = ['Editor', 'Executions', 'Evaluations'] as const

type TWorkspaceTab = (typeof WORKSPACE_TABS)[number]

const EXECUTION_HISTORY = [
  { id: 'exec-1', timestamp: 'Oct 28, 13:46:09', duration: '50ms', status: 'success' },
  { id: 'exec-2', timestamp: 'Oct 28, 13:46:05', duration: '44ms', status: 'success' },
  { id: 'exec-3', timestamp: 'Oct 28, 13:45:58', duration: '138ms', status: 'error' },
  { id: 'exec-4', timestamp: 'Oct 26, 11:46:38', duration: '137ms', status: 'error' },
  { id: 'exec-5', timestamp: 'Oct 26, 11:46:19', duration: '53ms', status: 'success' },
  { id: 'exec-6', timestamp: 'Oct 23, 14:49:01', duration: '92ms', status: 'error' },
  { id: 'exec-7', timestamp: 'Oct 23, 14:42:30', duration: '113ms', status: 'error' },
  { id: 'exec-8', timestamp: 'Oct 23, 14:37:37', duration: '223ms', status: 'error' },
  { id: 'exec-9', timestamp: 'Oct 23, 14:37:21', duration: '1.737s', status: 'success' },
  { id: 'exec-10', timestamp: 'Oct 23, 14:09:58', duration: '61ms', status: 'success' },
] as const

const EDGE_STROKE_CLASSES: Record<TWorkflowNodeColor, string> = {
  cyan: 'stroke-primary',
  green: 'stroke-status-success-text',
  amber: 'stroke-status-warning-text',
  neutral: 'stroke-font-secondary',
}

const EDGE_FILL_CLASSES: Record<TWorkflowNodeColor, string> = {
  cyan: 'fill-primary',
  green: 'fill-status-success-text',
  amber: 'fill-status-warning-text',
  neutral: 'fill-font-secondary',
}

interface WorkflowCanvasProps {
  className?: string
}

interface TDragState {
  nodeId: string
  offsetX: number
  offsetY: number
}

interface TPanState {
  startX: number
  startY: number
  originX: number
  originY: number
}

interface TConnectionDraft {
  sourceId: string
  start: { x: number; y: number }
  end: { x: number; y: number }
}

interface TLooseEdgeDrag {
  edgeId: string
  sourceId: string
  startClientX: number
  startClientY: number
  originX: number
  originY: number
}

interface TNodeSize {
  width: number
  height: number
}

function findMagneticInput(clientX: number, clientY: number, sourceId: string) {
  let closestId: string | undefined
  let closestDistance = Number.POSITIVE_INFINITY

  document.querySelectorAll<HTMLElement>('[data-input-node-id]').forEach((input) => {
    const targetId = input.dataset.inputNodeId
    if (!targetId || targetId === sourceId) return
    const bounds = input.getBoundingClientRect()
    const distance = Math.hypot(clientX - (bounds.left + bounds.width / 2), clientY - (bounds.top + bounds.height / 2))
    if (distance <= CONNECTION_SNAP_RADIUS && distance < closestDistance) {
      closestId = targetId
      closestDistance = distance
    }
  })

  return closestId
}

export function WorkflowCanvas({ className }: WorkflowCanvasProps) {
  const isExportedPage = Boolean((globalThis as typeof globalThis & { __EVENT_CONSOLE_EXPORT__?: boolean }).__EVENT_CONSOLE_EXPORT__)
  const nodes = useAgentWorkflowStore((state) => state.nodes)
  const workflowEdges = useAgentWorkflowStore((state) => state.edges)
  const workflowLooseEdges = useAgentWorkflowStore((state) => state.looseEdges)
  const selectedNodeId = useAgentWorkflowStore((state) => state.selectedNodeId)
  const selectNode = useAgentWorkflowStore((state) => state.selectNode)
  const addNode = useAgentWorkflowStore((state) => state.addNode)
  const tidyNodes = useAgentWorkflowStore((state) => state.tidyNodes)
  const insertNode = useAgentWorkflowStore((state) => state.insertNode)
  const addBranchLine = useAgentWorkflowStore((state) => state.addBranchLine)
  const completeBranchLine = useAgentWorkflowStore((state) => state.completeBranchLine)
  const moveBranchLine = useAgentWorkflowStore((state) => state.moveBranchLine)
  const removeEdge = useAgentWorkflowStore((state) => state.removeEdge)
  const connectNodes = useAgentWorkflowStore((state) => state.connectNodes)
  const moveNode = useAgentWorkflowStore((state) => state.moveNode)
  const duplicateNode = useAgentWorkflowStore((state) => state.duplicateNode)
  const removeNode = useAgentWorkflowStore((state) => state.removeNode)
  const toggleNode = useAgentWorkflowStore((state) => state.toggleNode)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [panning, setPanning] = useState<TPanState | null>(null)
  const [connectionDraft, setConnectionDraft] = useState<TConnectionDraft | null>(null)
  const [looseEdgeDrag, setLooseEdgeDrag] = useState<TLooseEdgeDrag | null>(null)
  const [dragging, setDragging] = useState<TDragState | null>(null)
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null)
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null)
  const [hoveredEdgeId, setHoveredEdgeId] = useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isOrchestratorChatOpen, setIsOrchestratorChatOpen] = useState(false)
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<TWorkspaceTab>('Editor')
  const [autoRefreshExecutions, setAutoRefreshExecutions] = useState(true)
  const [nodeSizes, setNodeSizes] = useState<Record<string, TNodeSize>>({})
  const gridRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef(new Map<string, HTMLDivElement>())
  const editingNode = nodes.find((node) => node.id === editingNodeId) ?? null
  const connectionSourceId = connectionDraft?.sourceId
  const nodeIds = nodes.map((node) => node.id).join('|')

  useLayoutEffect(() => {
    const measureNodes = () => {
      const nextSizes: Record<string, TNodeSize> = {}
      nodeRefs.current.forEach((element, nodeId) => {
        nextSizes[nodeId] = { width: element.offsetWidth, height: element.offsetHeight }
      })
      setNodeSizes((current) => {
        const unchanged = Object.keys(nextSizes).length === Object.keys(current).length
          && Object.entries(nextSizes).every(([nodeId, size]) => (
            current[nodeId]?.width === size.width && current[nodeId]?.height === size.height
          ))
        return unchanged ? current : nextSizes
      })
    }

    measureNodes()
    const observer = new ResizeObserver(measureNodes)
    nodeRefs.current.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [nodeIds])

  const edges = useMemo(() => workflowEdges.flatMap((workflowEdge) => {
    const source = nodes.find((node) => node.id === workflowEdge.sourceId)
    const target = nodes.find((node) => node.id === workflowEdge.targetId)
    if (!source || !target) return []
    const sourceSize = nodeSizes[source.id] ?? FALLBACK_NODE_SIZE
    const targetSize = nodeSizes[target.id] ?? FALLBACK_NODE_SIZE
    const sourceRatio = 0.5
    const start = {
      x: source.position.x + sourceSize.width - EDGE_OVERLAP,
      y: source.position.y + (sourceSize.height * sourceRatio),
    }
    const end = {
      x: target.position.x + EDGE_OVERLAP,
      y: target.position.y + (targetSize.height / 2),
    }
    const controlOffset = Math.max(48, Math.abs(end.x - start.x) / 2)

    return {
      id: workflowEdge.id,
      source,
      target,
      branch: workflowEdge.branch,
      color: target.color,
      start,
      end,
      midpoint: { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 },
      path: `M ${start.x} ${start.y} C ${start.x + controlOffset} ${start.y}, ${end.x - controlOffset} ${end.y}, ${end.x} ${end.y}`,
    }
  }), [nodeSizes, nodes, workflowEdges])

  const terminalEdges = useMemo(() => workflowLooseEdges.flatMap((looseEdge) => {
    const source = nodes.find((node) => node.id === looseEdge.sourceId)
    if (!source) return []
    const sourceSize = nodeSizes[source.id] ?? FALLBACK_NODE_SIZE
    const start = {
      x: source.position.x + sourceSize.width - EDGE_OVERLAP,
      y: source.position.y + (sourceSize.height / 2),
    }
    return [{
      id: looseEdge.id,
      source,
      start,
      end: {
        x: start.x + looseEdge.offsetX,
        y: start.y + looseEdge.offsetY,
      },
    }]
  }), [nodeSizes, nodes, workflowLooseEdges])

  useEffect(() => {
    if (!looseEdgeDrag) return

    const handlePointerMove = (event: PointerEvent) => {
      moveBranchLine(looseEdgeDrag.edgeId, {
        x: Math.max(48, looseEdgeDrag.originX + ((event.clientX - looseEdgeDrag.startClientX) / zoom)),
        y: looseEdgeDrag.originY + ((event.clientY - looseEdgeDrag.startClientY) / zoom),
      })
    }
    const handlePointerUp = (event: PointerEvent) => {
      const targetId = findMagneticInput(event.clientX, event.clientY, looseEdgeDrag.sourceId)
      if (targetId && targetId !== looseEdgeDrag.sourceId) {
        connectNodes(looseEdgeDrag.sourceId, targetId)
        removeEdge(looseEdgeDrag.edgeId)
        setSelectedEdgeId(null)
      }
      setLooseEdgeDrag(null)
    }
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp, { once: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [connectNodes, looseEdgeDrag, moveBranchLine, removeEdge, zoom])

  useEffect(() => {
    if (!dragging) return

    const handlePointerMove = (event: PointerEvent) => {
      const scene = sceneRef.current
      if (!scene) return

      const bounds = scene.getBoundingClientRect()
      const width = bounds.width / zoom
      const height = bounds.height / zoom
      const nodeSize = nodeSizes[dragging.nodeId] ?? FALLBACK_NODE_SIZE
      const x = Math.min(Math.max((event.clientX - bounds.left) / zoom - dragging.offsetX, 16), Math.max(16, width - nodeSize.width - 16))
      const y = Math.min(Math.max((event.clientY - bounds.top) / zoom - dragging.offsetY, 16), Math.max(16, height - nodeSize.height - 16))
      moveNode(dragging.nodeId, { x, y })
    }

    const handlePointerUp = () => setDragging(null)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp, { once: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [dragging, moveNode, nodeSizes, zoom])

  useEffect(() => {
    if (!panning) return

    const handlePointerMove = (event: PointerEvent) => {
      setPan({
        x: panning.originX + event.clientX - panning.startX,
        y: panning.originY + event.clientY - panning.startY,
      })
    }
    const handlePointerUp = () => setPanning(null)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp, { once: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [panning])

  useEffect(() => {
    if (!connectionSourceId) return

    const handlePointerMove = (event: PointerEvent) => {
      const scene = sceneRef.current
      if (!scene) return
      const bounds = scene.getBoundingClientRect()
      setConnectionDraft((current) => current ? {
        ...current,
        end: {
          x: (event.clientX - bounds.left) / zoom,
          y: (event.clientY - bounds.top) / zoom,
        },
      } : null)
    }
    const handlePointerUp = (event: PointerEvent) => {
      const targetId = findMagneticInput(event.clientX, event.clientY, connectionSourceId)
      if (targetId) connectNodes(connectionSourceId, targetId)
      setConnectionDraft(null)
    }
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp, { once: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [connectNodes, connectionSourceId, zoom])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLElement && (
        target.isContentEditable
        || target.tagName === 'INPUT'
        || target.tagName === 'TEXTAREA'
        || target.tagName === 'SELECT'
      )) return

      const duplicateShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'd'
      if (duplicateShortcut && selectedNodeId) {
        event.preventDefault()
        duplicateNode(selectedNodeId)
        return
      }

      if ((!selectedNodeId && !selectedEdgeId) || (event.key !== 'Delete' && event.key !== 'Backspace')) return

      event.preventDefault()
      if (selectedNodeId) removeNode(selectedNodeId)
      else if (selectedEdgeId) {
        removeEdge(selectedEdgeId)
        setSelectedEdgeId(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [duplicateNode, removeEdge, removeNode, selectedEdgeId, selectedNodeId])

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(document.fullscreenElement === gridRef.current)
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const handleWheel = (event: WheelEvent) => {
      const target = event.target as Element
      if (target.closest('[role="dialog"]')) return
      event.preventDefault()
      const bounds = grid.getBoundingClientRect()
      const pointerX = event.clientX - bounds.left
      const pointerY = event.clientY - bounds.top
      const delta = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? event.deltaY : event.deltaY * 24
      setZoom((current) => {
        const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current * Math.exp(-delta * 0.0018)))
        setPan((currentPan) => ({
          x: pointerX - ((pointerX - currentPan.x) / current) * next,
          y: pointerY - ((pointerY - currentPan.y) / current) * next,
        }))
        return next
      })
    }

    grid.addEventListener('wheel', handleWheel, { passive: false })
    return () => grid.removeEventListener('wheel', handleWheel)
  }, [])

  const handleDragStart = (event: ReactPointerEvent<HTMLButtonElement>, nodeId: string) => {
    const scene = sceneRef.current
    const node = nodes.find((item) => item.id === nodeId)
    if (!scene || !node || event.button !== 0) return

    const bounds = scene.getBoundingClientRect()
    setDragging({
      nodeId,
      offsetX: (event.clientX - bounds.left) / zoom - node.position.x,
      offsetY: (event.clientY - bounds.top) / zoom - node.position.y,
    })
    selectNode(nodeId)
  }

  const zoomIn = () => setZoom((current) => Math.min(MAX_ZOOM, current * ZOOM_BUTTON_FACTOR))
  const zoomOut = () => setZoom((current) => Math.max(MIN_ZOOM, current / ZOOM_BUTTON_FACTOR))
  const toggleFullscreen = async () => {
    if (document.fullscreenElement === gridRef.current) await document.exitFullscreen()
    else await gridRef.current?.requestFullscreen()
  }
  const handleCanvasPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    const target = event.target as Element
    if (target.closest('button, [role="menu"], [role="menuitem"], [data-workflow-interactive], g')) return
    event.preventDefault()
    selectNode(null)
    setPanning({
      startX: event.clientX,
      startY: event.clientY,
      originX: pan.x,
      originY: pan.y,
    })
  }
  const handleConnectStart = (event: ReactPointerEvent<HTMLButtonElement>, sourceId: string) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    const source = nodes.find((node) => node.id === sourceId)
    if (!source) return
    const sourceSize = nodeSizes[sourceId] ?? FALLBACK_NODE_SIZE
    const start = {
      x: source.position.x + sourceSize.width - EDGE_OVERLAP,
      y: source.position.y + (sourceSize.height / 2),
    }
    setConnectionDraft({ sourceId, start, end: start })
  }
  const handleNodeOpen = (nodeId: string) => {
    selectNode(nodeId)
    setEditingNodeId(nodeId)
  }
  const handleOrchestratorOpen = () => {
    setIsOrchestratorChatOpen(true)
  }

  return (
    <WorkflowGrid
      ref={gridRef}
      className={cn('relative min-h-96 flex-1 overflow-hidden', panning ? 'cursor-grabbing' : 'cursor-grab', className)}
      style={{ backgroundPosition: `${pan.x}px ${pan.y}px` }}
      onPointerDown={handleCanvasPointerDown}
    >
      <div
        data-workflow-interactive
        role="tablist"
        aria-label="Workflow workspace views"
        className="absolute left-4 top-4 z-40 flex items-center gap-1 rounded-md bg-item-active p-1"
      >
        {WORKSPACE_TABS.map((tab) => {
          const active = activeWorkspaceTab === tab

          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              className={cn(
                'h-9 rounded px-3.5 text-body-sm font-medium text-font-secondary transition-colors hover:text-font-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary',
                active && 'bg-canvas text-font-primary shadow-sm',
              )}
              onClick={() => setActiveWorkspaceTab(tab)}
            >
              {tab}
            </button>
          )
        })}
      </div>

      {activeWorkspaceTab === 'Executions' && (
        <aside
          data-workflow-interactive
          aria-label="Execution history"
          className="absolute bottom-4 left-4 top-16 z-30 flex w-[300px] max-w-[calc(100%-2rem)] flex-col overflow-hidden border border-border-soft bg-panel shadow-xl"
          onWheel={(event) => event.stopPropagation()}
          onTouchMove={(event) => event.stopPropagation()}
        >
          <div className="border-b border-border-soft px-3 py-3">
            <div className="flex items-center gap-2">
              <h3 className="text-body-sm font-semibold text-font-primary">Executions</h3>
              <span className="truncate text-label-sm text-font-muted">No active executions</span>
              <i className="ph ph-info ml-auto shrink-0 text-body-sm text-font-secondary" aria-hidden="true" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <button
                type="button"
                aria-pressed={autoRefreshExecutions}
                className="flex items-center gap-2 text-label-sm font-medium text-font-primary"
                onClick={() => setAutoRefreshExecutions((value) => !value)}
              >
                <span className={cn('flex size-5 items-center justify-center border transition-colors', autoRefreshExecutions ? 'border-status-warning-text bg-status-warning-text text-canvas' : 'border-border-control bg-canvas text-transparent')}>
                  <i className="ph-bold ph-check text-label-sm" aria-hidden="true" />
                </span>
                Auto refresh
              </button>
              <Button type="button" variant="outline" size="xs" className="size-8 px-0" aria-label="Filter executions">
                <i className="ph ph-funnel text-body-sm" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <PerfectScrollArea className="min-h-0 flex-1" options={{ wheelPropagation: false, suppressScrollX: true }}>
            <div className="divide-y divide-border-soft">
              {EXECUTION_HISTORY.map((execution) => {
                const succeeded = execution.status === 'success'

                return (
                  <button
                    key={execution.id}
                    type="button"
                    className={cn(
                      'relative flex min-h-[64px] w-full items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-item-active',
                      'before:absolute before:inset-y-0 before:left-0 before:w-1',
                      succeeded ? 'before:bg-status-success-text' : 'before:bg-error',
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <strong className="block text-body-sm font-medium text-font-primary">{execution.timestamp}</strong>
                      <span className="mt-0.5 block text-label-sm text-font-secondary">
                        <span className={succeeded ? 'text-font-primary' : 'text-error'}>{succeeded ? 'Succeeded' : 'Error'}</span>
                        {' in '}{execution.duration}
                      </span>
                    </span>
                    {!succeeded && <i className="ph ph-arrow-clockwise text-body-sm text-status-warning-text" aria-label="Retry available" />}
                    <i className="ph ph-flask text-body-sm text-font-secondary" aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </PerfectScrollArea>
        </aside>
      )}

      <CanvasScene
        ref={sceneRef}
        className="origin-top-left"
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transition: panning ? 'none' : 'transform 70ms ease-out',
        }}
      >
        <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
          <defs>
            {Object.entries(EDGE_FILL_CLASSES).map(([color, fillClass]) => (
              <marker key={color} id={`workflow-arrow-${color}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" className={fillClass} />
              </marker>
            ))}
          </defs>
          {edges.map((edge) => {
            const highlighted = selectedEdgeId === edge.id || hoveredEdgeId === edge.id
            return (
              <g
                key={edge.id}
                className="pointer-events-auto cursor-pointer"
                onPointerEnter={() => setHoveredEdgeId(edge.id)}
                onPointerLeave={() => setHoveredEdgeId(null)}
                onClick={() => {
                  selectNode(null)
                  setSelectedEdgeId(edge.id)
                }}
              >
                <path d={edge.path} className="fill-none stroke-transparent" strokeWidth="18" />
                <path
                  d={edge.path}
                  className={cn('workflow-edge-line fill-none stroke-2 transition-opacity', EDGE_STROKE_CLASSES[edge.color], highlighted ? 'opacity-100' : 'opacity-70')}
                  markerEnd={`url(#workflow-arrow-${edge.color})`}
                />
              </g>
            )
          })}
          {terminalEdges.map((edge) => {
            const path = `M ${edge.start.x} ${edge.start.y} C ${edge.start.x + 44} ${edge.start.y}, ${edge.end.x - 36} ${edge.end.y}, ${edge.end.x} ${edge.end.y}`
            const highlighted = selectedEdgeId === edge.id || hoveredEdgeId === edge.id
            return (
              <g
                key={edge.id}
                className="pointer-events-auto cursor-grab active:cursor-grabbing"
                onPointerDown={(event) => {
                  if (event.button !== 0) return
                  const looseEdge = workflowLooseEdges.find((item) => item.id === edge.id)
                  if (!looseEdge) return
                  event.stopPropagation()
                  setLooseEdgeDrag({
                    edgeId: edge.id,
                    sourceId: edge.source.id,
                    startClientX: event.clientX,
                    startClientY: event.clientY,
                    originX: looseEdge.offsetX,
                    originY: looseEdge.offsetY,
                  })
                }}
                onPointerEnter={() => setHoveredEdgeId(edge.id)}
                onPointerLeave={() => setHoveredEdgeId(null)}
                onClick={() => {
                  selectNode(null)
                  setSelectedEdgeId(edge.id)
                }}
              >
                <path d={path} className="fill-none stroke-transparent" strokeWidth="18" />
                <path d={path} className={cn('workflow-edge-line fill-none stroke-2', EDGE_STROKE_CLASSES[edge.source.color], highlighted ? 'opacity-100' : 'opacity-70')} />
              </g>
            )
          })}
          {connectionDraft && (
            <path
              d={`M ${connectionDraft.start.x} ${connectionDraft.start.y} C ${connectionDraft.start.x + 72} ${connectionDraft.start.y}, ${connectionDraft.end.x - 72} ${connectionDraft.end.y}, ${connectionDraft.end.x} ${connectionDraft.end.y}`}
              className="fill-none stroke-primary stroke-2"
              strokeDasharray="7 6"
            />
          )}
        </svg>

        {edges.map((edge) => (
          <ConnectorAnchor key={`${edge.id}-add`} data-workflow-interactive $x={edge.midpoint.x} $y={edge.midpoint.y}>
            <AddNodeMenu
              targetNodeId={edge.source.id}
              targetNodeTitle={edge.source.title}
              branch={edge.branch}
              edgeId={edge.id}
              onInsert={insertNode}
            />
          </ConnectorAnchor>
        ))}

        {terminalEdges.map((edge) => (
          <ConnectorAnchor key={`${edge.id}-add`} data-workflow-interactive $x={edge.end.x} $y={edge.end.y}>
            <AddNodeMenu
              onAdd={(type, color) => completeBranchLine(edge.id, type, color)}
            />
          </ConnectorAnchor>
        ))}

        {nodes.map((node) => (
          <NodeAnchor
            key={node.id}
            data-workflow-interactive
            ref={(element) => {
              if (element) nodeRefs.current.set(node.id, element)
              else nodeRefs.current.delete(node.id)
            }}
            $x={node.position.x}
            $y={node.position.y}
          >
            <WorkflowNode
              node={node}
              hasInput={workflowEdges.some((edge) => edge.targetId === node.id)}
              selected={selectedNodeId === node.id}
              onSelect={selectNode}
              onOpen={handleNodeOpen}
              onInsert={insertNode}
              onRemove={removeNode}
              onToggle={toggleNode}
              onAddBranchLine={addBranchLine}
              onConnectStart={handleConnectStart}
              onDragStart={handleDragStart}
            />
          </NodeAnchor>
        ))}
      </CanvasScene>

      <div className="absolute bottom-4 left-4 z-30 flex flex-col border border-border-default bg-item-active">
        <Button type="button" variant="ghost" size="icon" onClick={zoomIn} aria-label="Zoom in workspace">
          <i className="ph ph-plus" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={zoomOut} aria-label="Zoom out workspace">
          <i className="ph ph-minus" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}>
          <i className={cn('ph', isFullscreen ? 'ph-corners-in' : 'ph-corners-out')} aria-hidden="true" />
        </Button>
      </div>

      <div
        data-workflow-interactive
        className="absolute bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-0.5 rounded-none border border-border-control bg-panel p-1 shadow-lg"
      >
        <Button type="button" variant="ghost" size="sm" className="rounded-none px-3 text-font-primary hover:text-font-primary" onClick={tidyNodes}>
          <i className="ph ph-squares-four text-body-lg" aria-hidden="true" />
          Tidy up
        </Button>
        <span className="h-6 w-px bg-border-soft" aria-hidden="true" />
        <AddNodeMenu onAdd={addNode} triggerLabel="Add node" className="rounded-none px-3 text-font-primary hover:text-font-primary" />
        <span className="h-6 w-px bg-border-soft" aria-hidden="true" />
        <Button type="button" variant="ghost" size="sm" className="rounded-none px-3 text-font-primary hover:text-font-primary" onClick={() => addNode('agent')}>
          <i className="ph ph-robot text-body-lg" aria-hidden="true" />
          New agent
        </Button>
        <span className="h-6 w-px bg-border-soft" aria-hidden="true" />
        <Button type="button" variant="ghost" size="sm" className="rounded-none px-3 text-primary hover:text-primary-hover" onClick={handleOrchestratorOpen}>
          <i className="ph ph-sparkle text-body-lg" aria-hidden="true" />
          Orchestrator
        </Button>
      </div>

      {!isExportedPage && (
        <Button
          type="button"
          size="sm"
          data-export-control
          className="absolute bottom-5 right-5 z-40 rounded-full border border-accent-outline bg-primary px-5 text-font-on-accent shadow-lg hover:bg-primary-bold"
          onClick={() => void exportWorkflowHtml(nodes, workflowEdges, workflowLooseEdges)}
          aria-label="Generate dan download HTML dengan CSS inline"
          title="Download seluruh desain sebagai satu file HTML"
        >
          <i className="ph ph-download-simple text-body-lg" aria-hidden="true" />
          Download
        </Button>
      )}

      <NodeEditorDialog
        node={editingNode}
        open={Boolean(editingNode)}
        onRemove={removeNode}
        onOpenChange={(open) => {
          if (!open) setEditingNodeId(null)
        }}
      />
      <OrchestratorChatPanel open={isOrchestratorChatOpen} onClose={() => setIsOrchestratorChatOpen(false)} />
      <span className="absolute bottom-1 right-32 font-mono text-label-sm text-font-disabled">EVENT Flow</span>
    </WorkflowGrid>
  )
}

const WorkflowGrid = styled.div`
  background-color: var(--bg-canvas);
  background-image: radial-gradient(
    circle,
    var(--border-default) var(--canvas-dot-size),
    transparent var(--canvas-dot-size)
  );
  background-size: var(--canvas-grid-size) var(--canvas-grid-size);

  &:fullscreen {
    width: 100vw;
    height: 100vh;
    min-height: 100vh;
    background-color: var(--bg-canvas);
  }

  .workflow-edge-line {
    stroke-dasharray: 10 8;
    animation: workflow-edge-flow 900ms linear infinite;
  }

  @keyframes workflow-edge-flow {
    to {
      stroke-dashoffset: -18;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .workflow-edge-line {
      animation: none;
      stroke-dasharray: none;
    }
  }
`

const CanvasScene = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 3600px;
  height: 2200px;
`

const NodeAnchor = styled.div<{ $x: number; $y: number }>`
  position: absolute;
  left: ${({ $x }) => `${$x}px`};
  top: ${({ $y }) => `${$y}px`};
  z-index: 20;
`

const ConnectorAnchor = styled.div<{ $x: number; $y: number }>`
  position: absolute;
  left: ${({ $x }) => `${$x}px`};
  top: ${({ $y }) => `${$y}px`};
  z-index: 10;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 150ms ease;

  &:hover,
  &:focus-within {
    opacity: 1;
  }
`
