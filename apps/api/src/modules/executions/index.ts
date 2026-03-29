import type { ExecutionRecord } from '@workflow/schema'

export const executionsModule = {
  list(): ExecutionRecord[] {
    return [
      {
        id: 'exec_demo_001',
        workflowId: 'wf_demo_001',
        status: 'running',
        triggerType: 'manual',
        startedAt: '2026-03-29T10:15:00Z',
        finishedAt: null,
        nodeResults: [
          { nodeId: 'node_start', status: 'success', durationMs: 120, summary: '开始节点已触发' },
          { nodeId: 'node_http', status: 'running', durationMs: 760, summary: '正在请求外部内容接口' }
        ]
      }
    ]
  }
}
