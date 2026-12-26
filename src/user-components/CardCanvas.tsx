import type { ReactNode } from 'react'
import { useEditor, useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'
import { shadowToCss, type ShadowSize } from '../utils/assets'

export interface CardCanvasProps {
  background?: string
  padding?: number
  gap?: number
  borderRadius?: number
  borderWidth?: number
  borderColor?: string
  shadow?: ShadowSize
  children?: ReactNode
}

export const CardCanvas: UserComponent<CardCanvasProps> = ({
  background = '#ffffff',
  padding = 20,
  gap = 12,
  borderRadius = 14,
  borderWidth = 1,
  borderColor = 'rgba(22, 24, 29, 0.09)',
  shadow = 'sm',
  children,
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()
  const { enabled } = useEditor((state) => ({ enabled: state.options.enabled }))
  const isEmpty = !children || (Array.isArray(children) && children.length === 0)

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: `${gap}px`,
        padding: `${padding}px`,
        background,
        borderRadius: `${borderRadius}px`,
        border: borderWidth > 0 ? `${borderWidth}px solid ${borderColor}` : 'none',
        boxShadow: shadowToCss(shadow),
        boxSizing: 'border-box',
        width: '100%',
        minHeight: 72,
      }}
    >
      {children}
      {isEmpty && enabled && (
        <div className="cs-empty-dropzone">拖入图片、标题、按钮或嵌套分栏到此卡片</div>
      )}
    </div>
  )
}

function CardCanvasSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as CardCanvasProps }))

  return (
    <InspectorSection title="卡片外观">
      <ColorField
        label="背景色"
        value={props.background ?? '#ffffff'}
        onChange={(v) => setProp((p: CardCanvasProps) => (p.background = v))}
      />
      <NumberSlider
        label="内边距"
        value={props.padding ?? 20}
        min={0}
        max={64}
        onChange={(v) => setProp((p: CardCanvasProps) => (p.padding = v))}
      />
      <NumberSlider
        label="内容间距"
        value={props.gap ?? 12}
        min={0}
        max={40}
        onChange={(v) => setProp((p: CardCanvasProps) => (p.gap = v))}
      />
      <NumberSlider
        label="圆角大小"
        value={props.borderRadius ?? 14}
        min={0}
        max={40}
        onChange={(v) => setProp((p: CardCanvasProps) => (p.borderRadius = v))}
      />
      <NumberSlider
        label="边框宽度"
        value={props.borderWidth ?? 1}
        min={0}
        max={4}
        onChange={(v) => setProp((p: CardCanvasProps) => (p.borderWidth = v))}
      />
      {(props.borderWidth ?? 1) > 0 && (
        <ColorField
          label="边框颜色"
          value={props.borderColor ?? '#e4e2dc'}
          allowTransparent={false}
          onChange={(v) => setProp((p: CardCanvasProps) => (p.borderColor = v))}
        />
      )}
      <SegmentedControl
        label="阴影层级"
        value={props.shadow ?? 'sm'}
        options={[
          { label: '无', value: 'none' },
          { label: '轻', value: 'sm' },
          { label: '中', value: 'md' },
          { label: '重', value: 'lg' },
        ]}
        onChange={(v) => setProp((p: CardCanvasProps) => (p.shadow = v))}
      />
    </InspectorSection>
  )
}

CardCanvas.craft = {
  displayName: '可嵌套卡片',
  props: {
    background: '#ffffff',
    padding: 20,
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e6e4de',
    shadow: 'sm',
  },
  related: {
    settings: CardCanvasSettings,
  },
}
