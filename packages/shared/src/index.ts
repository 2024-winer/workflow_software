export type Identifier = string

export type WorkflowStatus = 'draft' | 'published' | 'archived'

export type ExecutionStatus = 'idle' | 'running' | 'success' | 'failed' | 'paused'

export type TriggerType = 'manual' | 'schedule' | 'webhook'

export interface SelectOption<T extends string = string> {
  label: string
  value: T
}

export const formatDateTime = (value: string | null) => {
  if (!value) {
    return '未完成'
  }

  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(value))
}
