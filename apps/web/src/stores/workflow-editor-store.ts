import { create } from 'zustand'
import { createDemoWorkflow, workflowNodeDefinitions } from '@workflow/nodes'
import type { WorkflowDocument, WorkflowNodeDefinition, WorkflowNodeInstance } from '@workflow/schema'

interface WorkflowEditorState {
  workflow: WorkflowDocument
  selectedNodeId: string | null
  nodeDefinitions: WorkflowNodeDefinition[]
  selectNode: (nodeId: string | null) => void
  updateNodeConfig: (nodeId: string, key: string, value: string) => void
}

const initialWorkflow = createDemoWorkflow()

export const useWorkflowEditorStore = create<WorkflowEditorState>((set) => ({
  workflow: initialWorkflow,
  selectedNodeId: initialWorkflow.nodes[0]?.id ?? null,
  nodeDefinitions: workflowNodeDefinitions,
  selectNode: (selectedNodeId) => set({ selectedNodeId }),
  updateNodeConfig: (nodeId, key, value) =>
    set((state) => ({
      workflow: {
        ...state.workflow,
        nodes: state.workflow.nodes.map((node) =>
          node.id === nodeId
            ? {
                ...node,
                config: {
                  ...node.config,
                  [key]: value
                }
              }
            : node
        )
      }
    }))
}))

export const findNodeDefinition = (
  definitions: WorkflowNodeDefinition[],
  node: WorkflowNodeInstance | undefined
) => definitions.find((definition) => definition.type === node?.type)
