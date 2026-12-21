export type TWorkflowNodeType = 'event' | 'question' | 'agent' | 'decision' | 'condition'
export type TWorkflowNodeColor = 'cyan' | 'green' | 'amber' | 'neutral'
export type TWorkflowBranch = 'default' | 'if' | 'else'

export interface TWorkflowEdge {
  id: string
  sourceId: string
  targetId: string
  branch: TWorkflowBranch
}

export interface TWorkflowLooseEdge {
  id: string
  sourceId: string
  offsetX: number
  offsetY: number
}

export interface TWorkflowNode {
  id: string
  type: TWorkflowNodeType
  color: TWorkflowNodeColor
  position: {
    x: number
    y: number
  }
  eyebrow: string
  title: string
  icon: string
  enabled?: boolean
  meta?: string
  tags?: string[]
}
