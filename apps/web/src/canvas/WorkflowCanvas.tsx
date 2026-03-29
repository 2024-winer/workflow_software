import { useMemo } from 'react'
import ReactFlow, { Background, Controls, MiniMap, MarkerType, type Edge, type Node, type NodeMouseHandler } from 'reactflow'
import { useWorkflowEditorStore } from '../stores/workflow-editor-store'

const colorMap: Record<string, string> = {
  start: '#22c55e',
  end: '#64748b',
  condition: '#f59e0b',
  http_request: '#3b82f6',
  notification: '#8b5cf6',
  approval: '#ec4899'
}

export function WorkflowCanvas() {
  const workflow = useWorkflowEditorStore((state) => state.workflow)
  const selectNode = useWorkflowEditorStore((state) => state.selectNode)

  const nodes = useMemo<Node[]>(
    () =>
      workflow.nodes.map((node) => ({
        id: node.id,
        position: node.position,
        data: {
          label: node.name
        },
        style: {
          width: 180,
          borderRadius: 16,
          padding: 12,
          color: '#e2e8f0',
          border: `1px solid ${colorMap[node.type] ?? '#475569'}`,
          background: 'rgba(15, 23, 42, 0.96)',
          boxShadow: '0 18px 40px rgba(15, 23, 42, 0.24)'
        }
      })),
    [workflow.nodes]
  )

  const edges = useMemo<Edge[]>(
    () =>
      workflow.edges.map((edge) => ({
        ...edge,
        animated: edge.sourceHandle === 'true',
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 22,
          height: 22
        },
        style: {
          strokeWidth: 2,
          stroke: '#64748b'
        }
      })),
    [workflow.edges]
  )

  const handleNodeClick: NodeMouseHandler = (_, node) => {
    selectNode(node.id)
  }

  return (
    <div className="canvas-shell">
      <div className="canvas-header">
        <div>
          <strong>{workflow.name}</strong>
          <p>{workflow.description}</p>
        </div>
        <div className="canvas-actions">
          <button>保存</button>
          <button>测试运行</button>
          <button className="primary">发布</button>
        </div>
      </div>
      <div className="canvas-body">
        <ReactFlow fitView nodes={nodes} edges={edges} onNodeClick={handleNodeClick}>
          <Background color="#334155" gap={20} size={1.2} />
          <MiniMap pannable zoomable />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  )
}
