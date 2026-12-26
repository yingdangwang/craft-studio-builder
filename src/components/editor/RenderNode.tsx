import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ROOT_NODE, useEditor, useNode } from '@craftjs/core'
import {
  ArrowDown,
  ArrowUp,
  Copy,
  CornerLeftUp,
  Move,
  Trash2,
} from 'lucide-react'
import { duplicateNode, moveNodeOrder } from '../../utils/nodeHelpers'

export function RenderNode({ render }: { render: ReactNode }) {
  const { id } = useNode()
  const { actions, query, isActive, enabled } = useEditor((_, q) => ({
    isActive: q.getEvent('selected').contains(id),
    enabled: q.getOptions().enabled,
  }))

  const {
    isHover,
    dom,
    name,
    moveable,
    deletable,
    parent,
    isCanvas,
    connectors: { drag },
  } = useNode((node) => ({
    isHover: node.events.hovered,
    dom: node.dom,
    name: node.data.custom?.displayName || node.data.displayName || node.data.name,
    moveable: query.node(node.id).isDraggable(),
    deletable: query.node(node.id).isDeletable(),
    parent: node.data.parent,
    isCanvas: node.data.isCanvas,
  }))

  const pillRef = useRef<HTMLDivElement | null>(null)

  const syncPillPos = useCallback(() => {
    const pill = pillRef.current
    if (!dom || !pill) return
    const rect = dom.getBoundingClientRect()
    const top = Math.max(58, rect.top - 28)
    const left = Math.max(8, rect.left)
    pill.style.top = `${top}px`
    pill.style.left = `${left}px`
  }, [dom])

  useEffect(() => {
    if (!dom) return
    const activeCls = isCanvas ? 'cs-node-canvas-selected' : 'cs-node-selected'
    if (!enabled) {
      dom.classList.remove('cs-node-hovered', 'cs-node-selected', 'cs-node-canvas-selected')
      return
    }
    if (isActive) {
      dom.classList.add(activeCls)
      dom.classList.remove('cs-node-hovered')
    } else if (isHover) {
      dom.classList.add('cs-node-hovered')
      dom.classList.remove('cs-node-selected', 'cs-node-canvas-selected')
    } else {
      dom.classList.remove('cs-node-hovered', 'cs-node-selected', 'cs-node-canvas-selected')
    }
    return () => {
      dom.classList.remove('cs-node-hovered', 'cs-node-selected', 'cs-node-canvas-selected')
    }
  }, [dom, isActive, isHover, isCanvas, enabled])

  useEffect(() => {
    if (!enabled || (!isActive && !isHover) || !dom) return
    syncPillPos()
    const stage = document.getElementById('cs-canvas-stage')
    stage?.addEventListener('scroll', syncPillPos, { passive: true })
    window.addEventListener('resize', syncPillPos, { passive: true })
    window.addEventListener('scroll', syncPillPos, { passive: true })
    return () => {
      stage?.removeEventListener('scroll', syncPillPos)
      window.removeEventListener('resize', syncPillPos)
      window.removeEventListener('scroll', syncPillPos)
    }
  }, [enabled, isActive, isHover, dom, syncPillPos])

  const showPill = enabled && isActive && id !== ROOT_NODE && Boolean(dom)

  return (
    <>
      {showPill &&
        createPortal(
          <div
            ref={pillRef}
            className={`cs-node-pill ${isCanvas ? 'cs-node-pill--canvas' : ''}`}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {moveable && (
              <span
                className="cs-pill-btn cs-pill-drag"
                title="拖拽移动"
                ref={(ref) => {
                  if (ref) {
                    drag(ref)
                  }
                }}
              >
                <Move size={12} />
              </span>
            )}
            <span className="cs-node-pill-name">{name}</span>
            <span className="cs-node-pill-sep" />
            {parent && parent !== ROOT_NODE && (
              <button
                type="button"
                className="cs-pill-btn"
                title="选中父容器"
                onClick={() => actions.selectNode(parent)}
              >
                <CornerLeftUp size={12} />
              </button>
            )}
            <button
              type="button"
              className="cs-pill-btn"
              title="上移"
              onClick={() => moveNodeOrder(query, actions, id, 'up')}
            >
              <ArrowUp size={12} />
            </button>
            <button
              type="button"
              className="cs-pill-btn"
              title="下移"
              onClick={() => moveNodeOrder(query, actions, id, 'down')}
            >
              <ArrowDown size={12} />
            </button>
            <button
              type="button"
              className="cs-pill-btn"
              title="复制整个模块"
              onClick={() => duplicateNode(query, actions, id)}
            >
              <Copy size={12} />
            </button>
            {deletable && (
              <button
                type="button"
                className="cs-pill-btn"
                title="删除"
                onClick={(e) => {
                  e.stopPropagation()
                  actions.delete(id)
                }}
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>,
          document.body,
        )}
      {render}
    </>
  )
}
