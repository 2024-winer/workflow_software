import { WorkflowCanvas } from '../../canvas/WorkflowCanvas'
import { findNodeDefinition, useWorkflowEditorStore } from '../../stores/workflow-editor-store'
import { formatDateTime } from '@workflow/shared'

export function WorkflowEditorPage() {
  const workflow = useWorkflowEditorStore((state) => state.workflow)
  const selectedNodeId = useWorkflowEditorStore((state) => state.selectedNodeId)
  const nodeDefinitions = useWorkflowEditorStore((state) => state.nodeDefinitions)
  const updateNodeConfig = useWorkflowEditorStore((state) => state.updateNodeConfig)

  const selectedNode = workflow.nodes.find((node) => node.id === selectedNodeId) ?? workflow.nodes[0]
  const selectedDefinition = findNodeDefinition(nodeDefinitions, selectedNode)

  return (
    <main className="editor-layout">
      <aside className="panel">
        <div className="panel-title">
          <h2>节点库</h2>
          <span>{nodeDefinitions.length} 个节点</span>
        </div>
        <div className="node-library">
          {nodeDefinitions.map((definition) => (
            <article className="node-card" key={definition.type}>
              <div className="node-card-top">
                <strong>{definition.label}</strong>
                <span>{definition.category}</span>
              </div>
              <p>{definition.description}</p>
            </article>
          ))}
        </div>
      </aside>

      <section className="workspace-panel">
        <WorkflowCanvas />
        <section className="run-panel">
          <div className="panel-title">
            <h2>运行记录</h2>
            <span>最近一次模拟执行</span>
          </div>
          <div className="run-summary">
            <div>
              <span>状态</span>
              <strong>运行中</strong>
            </div>
            <div>
              <span>触发方式</span>
              <strong>手动触发</strong>
            </div>
            <div>
              <span>开始时间</span>
              <strong>{formatDateTime('2026-03-29T10:15:00Z')}</strong>
            </div>
          </div>
          <ul className="run-log-list">
            <li>开始节点已完成</li>
            <li>HTTP 请求节点正在调用外部接口</li>
            <li>后续会进入条件判断与审批分支</li>
          </ul>
        </section>
      </section>

      <aside className="panel">
        <div className="panel-title">
          <h2>节点配置</h2>
          <span>{selectedDefinition?.label ?? '未选择'}</span>
        </div>
        {selectedNode && selectedDefinition ? (
          <div className="inspector">
            <div className="meta-block">
              <span>节点名称</span>
              <strong>{selectedNode.name}</strong>
            </div>
            <div className="meta-block">
              <span>节点类型</span>
              <strong>{selectedDefinition.label}</strong>
            </div>
            {selectedDefinition.configFields.length > 0 ? (
              selectedDefinition.configFields.map((field) => (
                <label className="field" key={field.key}>
                  <span>{field.label}</span>
                  {field.type === 'textarea' ? (
                    <textarea
                      value={String(selectedNode.config[field.key] ?? '')}
                      placeholder={field.placeholder}
                      onChange={(event) => updateNodeConfig(selectedNode.id, field.key, event.target.value)}
                    />
                  ) : (
                    <input
                      value={String(selectedNode.config[field.key] ?? '')}
                      placeholder={field.placeholder}
                      onChange={(event) => updateNodeConfig(selectedNode.id, field.key, event.target.value)}
                    />
                  )}
                </label>
              ))
            ) : (
              <div className="empty-hint">当前节点没有额外配置项。</div>
            )}
          </div>
        ) : (
          <div className="empty-hint">请在中间画布中选择一个节点。</div>
        )}
      </aside>
    </main>
  )
}
