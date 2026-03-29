import type { ExecutionStatus, Identifier, TriggerType, WorkflowStatus } from '@workflow/shared'

export type WorkflowNodeType =
  | 'start'
  | 'end'
  | 'condition'
  | 'http_request'
  | 'notification'
  | 'approval'

export interface WorkflowPort {
  key: string
  label: string
  dataType: 'string' | 'boolean' | 'number' | 'object' | 'any'
}

export interface WorkflowNodeConfigField {
  key: string
  label: string
  type: 'text' | 'textarea' | 'select' | 'number'
  required?: boolean
  placeholder?: string
}

export interface WorkflowNodeDefinition {
  type: WorkflowNodeType
  label: string
  category: '基础' | '执行' | '控制' | '交互'
  description: string
  inputs: WorkflowPort[]
  outputs: WorkflowPort[]
  configFields: WorkflowNodeConfigField[]
}

export interface WorkflowNodeInstance {
  id: Identifier
  type: WorkflowNodeType
  name: string
  position: {
    x: number
    y: number
  }
  config: Record<string, string | number | boolean>
}

export interface WorkflowEdge {
  id: Identifier
  source: Identifier
  target: Identifier
  sourceHandle?: string
  targetHandle?: string
}

export interface WorkflowDocument {
  id: Identifier
  name: string
  description: string
  status: WorkflowStatus
  version: number
  nodes: WorkflowNodeInstance[]
  edges: WorkflowEdge[]
  createdBy: Identifier
  createdAt: string
  updatedAt: string
}

export interface ExecutionRecord {
  id: Identifier
  workflowId: Identifier
  status: ExecutionStatus
  triggerType: TriggerType
  startedAt: string
  finishedAt: string | null
  nodeResults: Array<{
    nodeId: Identifier
    status: ExecutionStatus
    durationMs: number
    summary: string
  }>
}
