import type { WorkflowDocument, WorkflowNodeDefinition } from '@workflow/schema'

export const workflowNodeDefinitions: WorkflowNodeDefinition[] = [
  {
    type: 'start',
    label: '开始',
    category: '基础',
    description: '流程入口，负责接收手动、定时或 Webhook 触发。',
    inputs: [],
    outputs: [{ key: 'next', label: '下一步', dataType: 'any' }],
    configFields: []
  },
  {
    type: 'end',
    label: '结束',
    category: '基础',
    description: '流程终点，用于汇总执行结果。',
    inputs: [{ key: 'input', label: '输入', dataType: 'any' }],
    outputs: [],
    configFields: []
  },
  {
    type: 'condition',
    label: '条件判断',
    category: '控制',
    description: '根据表达式路由到不同分支。',
    inputs: [{ key: 'input', label: '输入', dataType: 'any' }],
    outputs: [
      { key: 'true', label: '满足条件', dataType: 'boolean' },
      { key: 'false', label: '不满足条件', dataType: 'boolean' }
    ],
    configFields: [
      { key: 'expression', label: '判断表达式', type: 'textarea', required: true, placeholder: '例如 amount > 1000' }
    ]
  },
  {
    type: 'http_request',
    label: 'HTTP 请求',
    category: '执行',
    description: '调用外部接口，获取或提交数据。',
    inputs: [{ key: 'input', label: '输入', dataType: 'object' }],
    outputs: [{ key: 'response', label: '响应数据', dataType: 'object' }],
    configFields: [
      { key: 'method', label: '请求方法', type: 'select', required: true },
      { key: 'url', label: '请求地址', type: 'text', required: true, placeholder: 'https://api.example.com/task' }
    ]
  },
  {
    type: 'notification',
    label: '消息通知',
    category: '执行',
    description: '发送系统消息、邮件或 IM 通知。',
    inputs: [{ key: 'input', label: '输入', dataType: 'any' }],
    outputs: [{ key: 'result', label: '发送结果', dataType: 'object' }],
    configFields: [
      { key: 'channel', label: '通知渠道', type: 'select', required: true },
      { key: 'message', label: '通知内容', type: 'textarea', required: true, placeholder: '请输入通知内容' }
    ]
  },
  {
    type: 'approval',
    label: '人工审批',
    category: '交互',
    description: '把任务交给人工处理，并等待审批结果。',
    inputs: [{ key: 'input', label: '输入', dataType: 'object' }],
    outputs: [
      { key: 'approved', label: '审批通过', dataType: 'boolean' },
      { key: 'rejected', label: '审批拒绝', dataType: 'boolean' }
    ],
    configFields: [
      { key: 'assignee', label: '审批人', type: 'text', required: true, placeholder: '请输入审批人账号' },
      { key: 'title', label: '审批标题', type: 'text', required: true, placeholder: '请输入审批主题' }
    ]
  }
]

export const createDemoWorkflow = (): WorkflowDocument => ({
  id: 'wf_demo_001',
  name: '内容发布审批流程',
  description: '从接口拉取内容，判断是否需要人工审批，审批后再发送通知。',
  status: 'draft',
  version: 1,
  nodes: [
    { id: 'node_start', type: 'start', name: '开始', position: { x: 80, y: 240 }, config: {} },
    { id: 'node_http', type: 'http_request', name: '获取内容数据', position: { x: 340, y: 240 }, config: { method: 'GET', url: 'https://api.example.com/posts/latest' } },
    { id: 'node_condition', type: 'condition', name: '是否需要审批', position: { x: 620, y: 240 }, config: { expression: 'riskScore > 60' } },
    { id: 'node_approval', type: 'approval', name: '人工审批', position: { x: 900, y: 120 }, config: { assignee: 'manager_001', title: '高风险内容审批' } },
    { id: 'node_notify', type: 'notification', name: '发送通知', position: { x: 900, y: 360 }, config: { channel: '企业微信', message: '内容已自动通过并进入发布流程' } },
    { id: 'node_end', type: 'end', name: '结束', position: { x: 1180, y: 240 }, config: {} }
  ],
  edges: [
    { id: 'edge_1', source: 'node_start', target: 'node_http' },
    { id: 'edge_2', source: 'node_http', target: 'node_condition' },
    { id: 'edge_3', source: 'node_condition', sourceHandle: 'true', target: 'node_approval' },
    { id: 'edge_4', source: 'node_condition', sourceHandle: 'false', target: 'node_notify' },
    { id: 'edge_5', source: 'node_approval', target: 'node_end' },
    { id: 'edge_6', source: 'node_notify', target: 'node_end' }
  ],
  createdBy: 'user_001',
  createdAt: '2026-03-29T09:00:00Z',
  updatedAt: '2026-03-29T09:00:00Z'
})
