import { createDemoWorkflow } from '@workflow/nodes'

export const workflowsModule = {
  list() {
    return [createDemoWorkflow()]
  }
}
