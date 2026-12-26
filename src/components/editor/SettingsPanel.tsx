import { createElement, useState } from 'react'
import { ROOT_NODE, useEditor } from '@craftjs/core'
import {
  Copy,
  CornerLeftUp,
  Layers,
  Palette,
  Shapes,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { duplicateNode } from '../../utils/nodeHelpers'
import type { MotionConfig, ShapeConfig } from '../../utils/motionAndShape'
import { MotionPanel, ShapePanel } from '../inspector/MotionShapePanels'

type InspectorTab = 'style' | 'motion' | 'shape'

export function SettingsPanel() {
  const [tab, setTab] = useState<InspectorTab>('style')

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
        motion: node.data.custom?.motion as MotionConfig | undefined,
        shape: node.data.custom?.shape as ShapeConfig | undefined,
        isDeletable: currentNodeId !== ROOT_NODE && q.node(currentNodeId).isDeletable(),
      },
    }
  })

  if (!selected) {
    return (
      <div className="cs-sidebar-right">
        <div className="cs-inspector-head">
          <div className="cs-inspector-title-wrap">
            <div className="cs-inspector-eyebrow">样式 · 动效 · 造型面板</div>
            <div className="cs-inspector-title">未选中组件</div>
          </div>
        </div>
        <div className="cs-empty-inspector">
          <div className="cs-empty-tips">
            <strong>高自由度动效 &amp; 异形技巧</strong>
            <ul>
              <li>点击任意组件，右侧可切换 <strong>样式 / 动效 / 造型</strong> 三个面板。</li>
              <li><strong>动效面板</strong>：支持入场动画、滚动触发、悬停微交互与常驻循环。</li>
              <li><strong>造型面板</strong>：一键把方正容器变成圆斑、拱门、票券、六边形或星爆，且裁剪可按区域。</li>
              <li><strong>异形图片按钮</strong>：上传透明 PNG/SVG 后自动启用像素级 Alpha 命中检测，透明角落不可误触。</li>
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

      {selected.id !== ROOT_NODE && (
        <div className="cs-ins-tabs" role="tablist" aria-label="属性分类">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'style'}
            className={`cs-ins-tab ${tab === 'style' ? 'cs-ins-tab--active' : ''}`}
            onClick={() => setTab('style')}
          >
            <Palette size={12} />
            <span>样式</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'motion'}
            className={`cs-ins-tab ${tab === 'motion' ? 'cs-ins-tab--active' : ''}`}
            onClick={() => setTab('motion')}
          >
            <Sparkles size={12} />
            <span>动效</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'shape'}
            className={`cs-ins-tab ${tab === 'shape' ? 'cs-ins-tab--active' : ''}`}
            onClick={() => setTab('shape')}
          >
            <Shapes size={12} />
            <span>造型</span>
          </button>
        </div>
      )}

      <div className="cs-inspector-scroll">
        {selected.id === ROOT_NODE || tab === 'style' ? (
          selected.settings ? (
            createElement(selected.settings)
          ) : (
            <div style={{ fontSize: 12.5, color: '#6b7280' }}>此节点暂无可配置属性。</div>
          )
        ) : tab === 'motion' ? (
          <MotionPanel
            nodeId={selected.id}
            value={selected.motion}
            onChange={(next) =>
              actions.setCustom(selected.id, (c: Record<string, unknown>) => {
                c.motion = next
              })
            }
          />
        ) : (
          <ShapePanel
            value={selected.shape}
            onChange={(next) =>
              actions.setCustom(selected.id, (c: Record<string, unknown>) => {
                c.shape = next
              })
            }
          />
        )}
      </div>
    </div>
  )
}
