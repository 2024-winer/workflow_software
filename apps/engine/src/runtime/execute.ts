import { createDemoWorkflow } from '@workflow/nodes'
import { createExecutionPlan } from '../core/plan.js'

export const runDemoExecution = () => {
  const workflow = createDemoWorkflow()
  const plan = createExecutionPlan(workflow)

  return {
    workflowId: workflow.id,
    status: 'running',
    totalSteps: plan.length,
    steps: plan
  }
}
