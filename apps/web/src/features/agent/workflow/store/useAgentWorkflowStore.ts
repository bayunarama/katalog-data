import { create } from 'zustand'

import type {
  TWorkflowBranch,
  TWorkflowEdge,
  TWorkflowLooseEdge,
  TWorkflowNode,
  TWorkflowNodeColor,
  TWorkflowNodeType,
} from '@/features/agent/workflow/types/agent-workflow.types'

const INITIAL_NODES: TWorkflowNode[] = [
  {
    id: 'event-source',
    type: 'event',
    color: 'cyan',
    position: { x: 160, y: 180 },
    eyebrow: 'EVENT',
    title: 'Event',
    icon: 'tray',
    enabled: true,
    meta: 'all fields · 3 members',
  },
  {
    id: 'risk-response',
    type: 'agent',
    color: 'neutral',
    position: { x: 560, y: 180 },
    eyebrow: 'AGENT',
    title: 'risk-response',
    icon: 'robot',
    enabled: true,
    tags: ['risk_analysis', 'coa'],
  },
]

const INITIAL_EDGES: TWorkflowEdge[] = [
  { id: 'event-source-risk-response-default', sourceId: 'event-source', targetId: 'risk-response', branch: 'default' },
]

const EXPORTED_WORKFLOW = (globalThis as typeof globalThis & {
  __EVENT_CONSOLE_WORKFLOW__?: {
    nodes: TWorkflowNode[]
    edges: TWorkflowEdge[]
    looseEdges: TWorkflowLooseEdge[]
  }
}).__EVENT_CONSOLE_WORKFLOW__

type TAddableNodeType = TWorkflowNodeType

interface AgentWorkflowState {
  nodes: TWorkflowNode[]
  edges: TWorkflowEdge[]
  looseEdges: TWorkflowLooseEdge[]
  selectedNodeId: string | null
  dirty: boolean
  selectNode: (nodeId: string | null) => void
  addNode: (type: TAddableNodeType, color?: TWorkflowNodeColor) => void
  addBranchLine: (sourceId: string) => void
  completeBranchLine: (edgeId: string, type: TAddableNodeType, color?: TWorkflowNodeColor) => void
  moveBranchLine: (edgeId: string, offset: { x: number; y: number }) => void
  removeEdge: (edgeId: string) => void
  connectNodes: (sourceId: string, targetId: string) => void
  insertNode: (targetNodeId: string, position: 'before' | 'after', type?: TAddableNodeType, color?: TWorkflowNodeColor, branch?: TWorkflowBranch, edgeId?: string) => void
  moveNode: (nodeId: string, position: TWorkflowNode['position']) => void
  duplicateNode: (nodeId: string) => void
  removeNode: (nodeId: string) => void
  toggleNode: (nodeId: string) => void
  tidyNodes: () => void
  discardChanges: () => void
  saveChanges: () => void
}

const NODE_PRESETS: Record<TAddableNodeType, Omit<TWorkflowNode, 'id' | 'position' | 'color'>> = {
  event: {
    type: 'event',
    eyebrow: 'EVENT',
    title: 'Event',
    icon: 'tray',
    enabled: true,
    meta: 'all fields · not configured',
  },
  question: {
    type: 'question',
    eyebrow: 'PERTANYAAN AI',
    title: 'Question',
    icon: 'question',
    enabled: true,
    meta: 'ya / tidak · belum dikonfigurasi',
  },
  agent: {
    type: 'agent',
    eyebrow: 'AGENT',
    title: 'new-agent',
    icon: 'robot',
    enabled: true,
    tags: ['belum_dikonfigurasi'],
  },
  decision: {
    type: 'decision',
    eyebrow: 'DECISION',
    title: 'decision-model',
    icon: 'git-branch',
    enabled: true,
    meta: 'choose a decision model',
  },
  condition: {
    type: 'condition',
    eyebrow: 'CONDITION',
    title: 'Percabangan',
    icon: 'git-branch',
    enabled: true,
  },
}

function cloneInitialNodes() {
  return INITIAL_NODES.map((node) => ({
    ...node,
    position: { ...node.position },
    tags: node.tags ? [...node.tags] : undefined,
  }))
}

function createEdge(sourceId: string, targetId: string, branch: TWorkflowBranch): TWorkflowEdge {
  return { id: `${sourceId}-${targetId}-${branch}`, sourceId, targetId, branch }
}

function getBranchOffset(branch: TWorkflowBranch) {
  if (branch === 'if') return -150
  if (branch === 'else') return 150
  return 0
}

function getDescendantIds(startId: string, edges: TWorkflowEdge[]) {
  const descendants = new Set<string>()
  const queue = [startId]
  while (queue.length) {
    const sourceId = queue.shift()
    edges.filter((edge) => edge.sourceId === sourceId).forEach((edge) => {
      if (!descendants.has(edge.targetId)) {
        descendants.add(edge.targetId)
        queue.push(edge.targetId)
      }
    })
  }
  return descendants
}

export const useAgentWorkflowStore = create<AgentWorkflowState>((set) => ({
  nodes: EXPORTED_WORKFLOW?.nodes.map((node) => ({ ...node, position: { ...node.position }, tags: node.tags ? [...node.tags] : undefined })) ?? cloneInitialNodes(),
  edges: EXPORTED_WORKFLOW?.edges.map((edge) => ({ ...edge })) ?? INITIAL_EDGES.map((edge) => ({ ...edge })),
  looseEdges: EXPORTED_WORKFLOW?.looseEdges.map((edge) => ({ ...edge })) ?? [],
  selectedNodeId: EXPORTED_WORKFLOW ? null : 'risk-response',
  dirty: false,
  selectNode: (selectedNodeId) => set({ selectedNodeId }),
  addNode: (type, color = 'cyan') =>
    set((state) => {
      const count = state.nodes.filter((node) => node.type === type).length + 1
      const node: TWorkflowNode = {
        ...NODE_PRESETS[type],
        id: `${type}-${count}`,
        color,
        position: {
          x: 320 + ((count - 1) * 28),
          y: 260 + ((count - 1) * 28),
        },
        title: count === 1 ? NODE_PRESETS[type].title : `${NODE_PRESETS[type].title}-${count}`,
      }
      return { nodes: [...state.nodes, node], selectedNodeId: node.id, dirty: true }
    }),
  addBranchLine: (sourceId) =>
    set((state) => {
      const source = state.nodes.find((node) => node.id === sourceId)
      if (!source) return state
      const branchCount = state.edges.filter((edge) => edge.sourceId === sourceId).length
        + state.looseEdges.filter((edge) => edge.sourceId === sourceId).length
      const offsetY = branchCount === 0 ? 0 : (Math.ceil(branchCount / 2) * 110 * (branchCount % 2 ? 1 : -1))
      const looseEdge: TWorkflowLooseEdge = {
        id: `${sourceId}-loose-${Date.now()}`,
        sourceId,
        offsetX: 128,
        offsetY,
      }
      return {
        looseEdges: [...state.looseEdges, looseEdge],
        selectedNodeId: null,
        dirty: true,
      }
    }),
  completeBranchLine: (edgeId, type, color = 'cyan') =>
    set((state) => {
      const looseEdge = state.looseEdges.find((edge) => edge.id === edgeId)
      const source = state.nodes.find((node) => node.id === looseEdge?.sourceId)
      if (!looseEdge || !source) return state
      const count = state.nodes.filter((node) => node.type === type).length + 1
      const node: TWorkflowNode = {
        ...NODE_PRESETS[type],
        id: `${type}-${count}`,
        color,
        position: { x: source.position.x + 256 + looseEdge.offsetX, y: source.position.y + looseEdge.offsetY },
        title: count === 1 ? NODE_PRESETS[type].title : `${NODE_PRESETS[type].title}-${count}`,
      }
      return {
        nodes: [...state.nodes, node],
        edges: [...state.edges, createEdge(source.id, node.id, 'default')],
        looseEdges: state.looseEdges.filter((edge) => edge.id !== edgeId),
        selectedNodeId: node.id,
        dirty: true,
      }
    }),
  moveBranchLine: (edgeId, offset) =>
    set((state) => ({
      looseEdges: state.looseEdges.map((edge) => edge.id === edgeId
        ? { ...edge, offsetX: offset.x, offsetY: offset.y }
        : edge),
      dirty: true,
    })),
  removeEdge: (edgeId) =>
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== edgeId),
      looseEdges: state.looseEdges.filter((edge) => edge.id !== edgeId),
      dirty: true,
    })),
  connectNodes: (sourceId, targetId) =>
    set((state) => {
      if (sourceId === targetId) return state
      const source = state.nodes.find((node) => node.id === sourceId)
      const target = state.nodes.find((node) => node.id === targetId)
      if (!source || !target) return state
      if (state.edges.some((edge) => edge.sourceId === sourceId && edge.targetId === targetId)) return state

      return {
        edges: [...state.edges, createEdge(sourceId, targetId, 'default')],
        selectedNodeId: targetId,
        dirty: true,
      }
    }),
  insertNode: (targetNodeId, position, type = 'agent', color = 'cyan', branch = 'default', edgeId) =>
    set((state) => {
      const sourceNode = state.nodes.find((node) => node.id === targetNodeId)
      if (!sourceNode) return state

      const count = state.nodes.filter((node) => node.type === type).length + 1
      const activeBranch = branch
      const outgoingEdge = edgeId
        ? state.edges.find((edge) => edge.id === edgeId)
        : state.edges.find((edge) => edge.sourceId === targetNodeId && edge.branch === activeBranch)
      const descendants = outgoingEdge ? getDescendantIds(outgoingEdge.targetId, state.edges) : new Set<string>()
      if (outgoingEdge) descendants.add(outgoingEdge.targetId)

      const node: TWorkflowNode = {
        ...NODE_PRESETS[type],
        id: `${type}-${count}`,
        color,
        position: {
          x: sourceNode.position.x + (position === 'after' ? 360 : -360),
          y: outgoingEdge
            ? (sourceNode.position.y + (state.nodes.find((item) => item.id === outgoingEdge.targetId)?.position.y ?? sourceNode.position.y)) / 2
            : sourceNode.position.y + getBranchOffset(activeBranch),
        },
        title: count === 1 ? NODE_PRESETS[type].title : `${NODE_PRESETS[type].title}-${count}`,
      }
      const shiftedNodes = state.nodes.map((currentNode) => (
        descendants.has(currentNode.id)
          ? { ...currentNode, position: { ...currentNode.position, x: currentNode.position.x + 360 } }
          : currentNode
      ))
      const edges = state.edges.filter((edge) => edge.id !== outgoingEdge?.id)
      edges.push(createEdge(sourceNode.id, node.id, activeBranch))
      if (outgoingEdge) edges.push(createEdge(node.id, outgoingEdge.targetId, 'default'))

      return { nodes: [...shiftedNodes, node], edges, selectedNodeId: node.id, dirty: true }
    }),
  moveNode: (nodeId, position) =>
    set((state) => ({
      nodes: state.nodes.map((node) => node.id === nodeId ? { ...node, position } : node),
      dirty: true,
    })),
  duplicateNode: (nodeId) =>
    set((state) => {
      const source = state.nodes.find((node) => node.id === nodeId)
      if (!source) return state
      const duplicate: TWorkflowNode = {
        ...source,
        id: `${source.type}-${Date.now()}`,
        title: `${source.title} copy`,
        position: { x: source.position.x + 48, y: source.position.y + 48 },
        tags: source.tags ? [...source.tags] : undefined,
      }
      return {
        nodes: [...state.nodes, duplicate],
        selectedNodeId: duplicate.id,
        dirty: true,
      }
    }),
  removeNode: (nodeId) =>
    set((state) => {
      const incomingEdge = state.edges.find((edge) => edge.targetId === nodeId)
      const outgoingEdges = state.edges.filter((edge) => edge.sourceId === nodeId)
      const retainedEdges = state.edges.filter((edge) => edge.sourceId !== nodeId && edge.targetId !== nodeId)
      if (incomingEdge && outgoingEdges.length === 1) {
        retainedEdges.push(createEdge(incomingEdge.sourceId, outgoingEdges[0].targetId, incomingEdge.branch))
      }
      const nodes = state.nodes.filter((node) => node.id !== nodeId)
      return {
        nodes,
        edges: retainedEdges,
        looseEdges: state.looseEdges.filter((edge) => edge.sourceId !== nodeId),
        selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
        dirty: true,
      }
    }),
  toggleNode: (nodeId) =>
    set((state) => ({
      nodes: state.nodes.map((node) => node.id === nodeId ? { ...node, enabled: !node.enabled } : node),
      dirty: true,
    })),
  tidyNodes: () =>
    set((state) => {
      const positioned = new Map<string, TWorkflowNode['position']>()
      const roots = state.nodes.filter((node) => !state.edges.some((edge) => edge.targetId === node.id))
      roots.forEach((root, rootIndex) => positioned.set(root.id, { x: 120, y: 180 + (rootIndex * 220) }))
      for (let pass = 0; pass < state.nodes.length; pass += 1) {
        state.edges.forEach((edge) => {
          const sourcePosition = positioned.get(edge.sourceId)
          if (sourcePosition && !positioned.has(edge.targetId)) {
            positioned.set(edge.targetId, {
              x: sourcePosition.x + 360,
              y: sourcePosition.y + getBranchOffset(edge.branch),
            })
          }
        })
      }
      return {
        nodes: state.nodes.map((node) => ({ ...node, position: positioned.get(node.id) ?? node.position })),
        dirty: true,
      }
    }),
  discardChanges: () =>
    set({
      nodes: cloneInitialNodes(),
      edges: INITIAL_EDGES.map((edge) => ({ ...edge })),
      looseEdges: [],
      selectedNodeId: 'risk-response',
      dirty: false,
    }),
  saveChanges: () => set({ dirty: false }),
}))
