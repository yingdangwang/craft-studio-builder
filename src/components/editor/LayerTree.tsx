import { useState } from 'react'
import { ROOT_NODE, useEditor } from '@craftjs/core'
import { ChevronDown, ChevronRight, Trash2 } from 'lucide-react'

function LayerRow({
  nodeId,
  depth,
}: {
  nodeId: string
  depth: number
}) {
  const [expanded, setExpanded] = useState(true)
  const { node, selectedId, actions, query } = useEditor((state, q) => ({
    node: state.nodes[nodeId],
    selectedId: q.getEvent('selected').first(),
  }))

  if (!node) return null

  const childIds = node.data.nodes || []
  const linkedIds = Object.values(node.data.linkedNodes || {})
  const allChildren = [...linkedIds, ...childIds]
  const hasChildren = allChildren.length > 0
  const isSelected = selectedId === nodeId
  const label =
    nodeId === ROOT_NODE
      ? '画布根节点 (ROOT)'
      : node.data.custom?.displayName || node.data.displayName || node.data.name
  const deletable = nodeId !== ROOT_NODE && query.node(nodeId).isDeletable()

  return (
    <div>
      <div
        className={`cs-layer-row ${isSelected ? 'cs-layer-row--selected' : ''}`}
        style={{ paddingLeft: `${depth * 13 + 6}px` }}
        onClick={() => actions.selectNode(nodeId)}
      >
        <button
          type="button"
          className="cs-layer-toggle"
          style={{ visibility: hasChildren ? 'visible' : 'hidden' }}
          aria-label={expanded ? '收起图层' : '展开图层'}
          onClick={(e) => {
            e.stopPropagation()
            setExpanded((prev) => !prev)
          }}
        >
          {expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        </button>

        <span className="cs-layer-name">{label}</span>

        {node.data.isCanvas && nodeId !== ROOT_NODE && (
          <span className="cs-layer-badge">容器</span>
        )}

        {deletable && (
          <button
            type="button"
            className="cs-layer-del"
            title="删除图层"
            onClick={(e) => {
              e.stopPropagation()
              actions.delete(nodeId)
            }}
          >
            <Trash2 size={12} />
          </button>
        )}
      </div>

      {hasChildren &&
        expanded &&
        allChildren.map((childId) => (
          <LayerRow key={childId} nodeId={childId} depth={depth + 1} />
        ))}
    </div>
  )
}

export function LayerTree() {
  return (
    <div>
      <div className="cs-toolbox-hint">
        点击任意图层即可定位并打开右侧样式面板；容器内支持无限层级嵌套。
      </div>
      <LayerRow nodeId={ROOT_NODE} depth={0} />
    </div>
  )
}
