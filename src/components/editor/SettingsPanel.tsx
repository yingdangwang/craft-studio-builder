import { createElement } from 'react'
import { ROOT_NODE, useEditor } from '@craftjs/core'
import { Copy, CornerLeftUp, Layers, Trash2 } from 'lucide-react'
import { duplicateNode } from '../../utils/nodeHelpers'

export function SettingsPanel() {
  const { selected, actions, query } = useEditor((state, q) => {
    const currentNodeId = q.getEvent('selected').first()
    if (!currentNodeId || !state.nodes[currentNodeId]) {
      return { selected: null }
    }
    const node = state.nodes[currentNodeId]
    return {
      selected: {
        id: currentNodeId,
        name:
          currentNodeId === ROOT_NODE
            ? '画布根节点 (ROOT)'
            : node.data.custom?.displayName || node.data.displayName || node.data.name,
        parent: node.data.parent,
        isCanvas: node.data.isCanvas,
        settings: node.related?.settings,
        isDeletable: currentNodeId !== ROOT_NODE && q.node(currentNodeId).isDeletable(),
      },
    }
  })

  if (!selected) {
    return (
      <div className="cs-sidebar-right">
        <div className="cs-inspector-head">
          <div className="cs-inspector-title-wrap">
            <div className="cs-inspector-eyebrow">样式装修面板</div>
            <div className="cs-inspector-title">未选中组件</div>
          </div>
        </div>
        <div className="cs-empty-inspector">
          <div className="cs-empty-tips">
            <strong>高自由度操作技巧</strong>
            <ul>
              <li>点击画布中的任意元素，右侧自动加载精细样式参数。</li>
              <li><strong>双击</strong>标题或正文文字即可在画布上直接改字。</li>
              <li>选中卡片或自由容器后，可从左侧拖入任意组件嵌套排布。</li>
              <li>支持 <code>Ctrl/Cmd + Z</code> 撤销、复制整棵子树与导出静态 HTML。</li>
            </ul>
          </div>
          <button
            type="button"
            className="cs-btn"
            style={{ justifyContent: 'center' }}
            onClick={() => actions.selectNode(ROOT_NODE)}
          >
            <Layers size={13} />
            <span>选中画布根节点设置</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cs-sidebar-right">
      <div className="cs-inspector-head">
        <div className="cs-inspector-title-wrap">
          <div className="cs-inspector-eyebrow">
            {selected.isCanvas ? '自由容器 · 可嵌套子组件' : '组件属性装修'}
          </div>
          <div className="cs-inspector-title">{selected.name}</div>
        </div>
        <div className="cs-inspector-actions">
          {selected.parent && (
            <button
              type="button"
              className="cs-icon-btn"
              title="选中父级容器"
              onClick={() => actions.selectNode(selected.parent!)}
            >
              <CornerLeftUp size={13} />
            </button>
          )}
          {selected.id !== ROOT_NODE && (
            <button
              type="button"
              className="cs-icon-btn"
              title="复制节点"
              onClick={() => duplicateNode(query, actions, selected.id)}
            >
              <Copy size={13} />
            </button>
          )}
          {selected.isDeletable && (
            <button
              type="button"
              className="cs-icon-btn"
              title="删除节点"
              onClick={() => actions.delete(selected.id)}
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="cs-inspector-scroll">
        {selected.settings ? (
          createElement(selected.settings)
        ) : (
          <div style={{ fontSize: 12.5, color: '#6b7280' }}>此节点暂无可配置属性。</div>
        )}
      </div>
    </div>
  )
}
