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
import {
  EASING_MAP,
  type MotionConfig,
  type ShapeConfig,
} from '../../utils/motionAndShape'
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
    motion,
    shape,
    isCustomShape,
    connectors: { drag },
  } = useNode((node) => ({
    isHover: node.events.hovered,
    dom: node.dom,
    name: node.data.custom?.displayName || node.data.displayName || node.data.name,
    moveable: query.node(node.id).isDraggable(),
    deletable: query.node(node.id).isDeletable(),
    parent: node.data.parent,
    isCanvas: node.data.isCanvas,
    motion: node.data.custom?.motion as MotionConfig | undefined,
    shape: node.data.custom?.shape as ShapeConfig | undefined,
    isCustomShape: Boolean(node.data.custom?.isCustomShape),
  }))

  const pillRef = useRef<HTMLDivElement | null>(null)
  const isNonRect = Boolean(isCustomShape || (shape?.preset && shape.preset !== 'rect'))

  const syncPillPos = useCallback(() => {
    const pill = pillRef.current
    if (!dom || !pill) return
    const rect = dom.getBoundingClientRect()
    const top = Math.max(58, rect.top - 28)
    const left = Math.max(8, rect.left)
    pill.style.top = `${top}px`
    pill.style.left = `${left}px`
  }, [dom])

  // Apply universal motion & organic shape attributes directly on the DOM node
  // so they render identically inside editor, preview, AND exported static HTML!
  useEffect(() => {
    if (!dom || id === ROOT_NODE) return

    const m = motion || {}
    if (m.entrance && m.entrance !== 'none') {
      dom.setAttribute('data-cs-anim', m.entrance)
      dom.style.setProperty('--cs-anim-dur', `${m.duration ?? 0.65}s`)
      dom.style.setProperty('--cs-anim-delay', `${m.delay ?? 0}s`)
      dom.style.setProperty('--cs-anim-ease', EASING_MAP[m.easing || 'spring'])
      if (m.scrollTrigger) {
        dom.setAttribute('data-cs-scroll', 'true')
      } else {
        dom.removeAttribute('data-cs-scroll')
      }
    } else {
      dom.removeAttribute('data-cs-anim')
      dom.removeAttribute('data-cs-scroll')
    }

    if (m.hover && m.hover !== 'none') {
      dom.setAttribute('data-cs-hover', m.hover)
    } else {
      dom.removeAttribute('data-cs-hover')
    }

    if (m.ambient && m.ambient !== 'none') {
      dom.setAttribute('data-cs-ambient', m.ambient)
    } else {
      dom.removeAttribute('data-cs-ambient')
    }

    const s = shape || {}
    if (s.preset && s.preset !== 'rect') {
      dom.setAttribute('data-cs-shape', s.preset)
    } else {
      dom.removeAttribute('data-cs-shape')
    }

    const rot = s.rotate ?? 0
    dom.style.setProperty('--cs-rotate', `${rot}deg`)
    if (rot !== 0) {
      dom.setAttribute('data-cs-rotated', 'true')
    } else {
      dom.removeAttribute('data-cs-rotated')
    }
  }, [dom, id, motion, shape])

  // Replay entrance animation cleanly when triggered from inspector or topbar
  useEffect(() => {
    if (!dom || id === ROOT_NODE) return
    const handleReplay = (e: Event) => {
      const targetId = (e as CustomEvent<{ nodeId: string | null }>).detail?.nodeId
      if (targetId && targetId !== id) return
      const anim = dom.getAttribute('data-cs-anim')
      if (!anim) return
      dom.classList.remove('cs-scroll-wait')
      dom.removeAttribute('data-cs-anim')
      void dom.offsetWidth
      dom.setAttribute('data-cs-anim', anim)
    }
    window.addEventListener('cs-replay-motion', handleReplay)
    return () => window.removeEventListener('cs-replay-motion', handleReplay)
  }, [dom, id])

  // Silhouette-hugging selection outlines for non-rectangular/image-button nodes
  useEffect(() => {
    if (!dom) return
    const clearAll = () => {
      dom.classList.remove(
        'cs-node-hovered',
        'cs-node-selected',
        'cs-node-canvas-selected',
        'cs-shape-node-hovered',
        'cs-shape-node-selected',
      )
    }
    clearAll()
    if (!enabled) return
    if (isActive) {
      if (isNonRect) {
        dom.classList.add('cs-shape-node-selected')
      } else {
        dom.classList.add(isCanvas ? 'cs-node-canvas-selected' : 'cs-node-selected')
      }
    } else if (isHover) {
      dom.classList.add(isNonRect ? 'cs-shape-node-hovered' : 'cs-node-hovered')
    }
    return clearAll
  }, [dom, isActive, isHover, isCanvas, enabled, isNonRect])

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
