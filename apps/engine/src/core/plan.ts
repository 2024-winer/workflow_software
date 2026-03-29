import type { WorkflowDocument } from '@workflow/schema'

export const createExecutionPlan = (workflow: WorkflowDocument) =>
  workflow.nodes.map((node, index) => ({
    step: index + 1,
    nodeId: node.id,
    nodeName: node.name,
    nodeType: node.type
  }))
