import { useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface BadgeBlockProps {
  text?: string
  bgColor?: string
  textColor?: string
  borderRadius?: number
  fontSize?: number
  align?: 'left' | 'center' | 'right'
}

export const BadgeBlock: UserComponent<BadgeBlockProps> = ({
  text = '2026 春季新品',
  bgColor = '#f4e6e1',
  textColor = '#bd4322',
  borderRadius = 999,
  fontSize = 11.5,
  align = 'left',
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()

  const justifyMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  }

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      style={{ display: 'flex', justifyContent: justifyMap[align], width: '100%' }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '4px 10px',
          background: bgColor,
          color: textColor,
          borderRadius: `${borderRadius}px`,
          fontSize: `${fontSize}px`,
          fontWeight: 700,
          letterSpacing: '0.03em',
          lineHeight: 1.2,
        }}
      >
        {text}
      </span>
    </div>
  )
}

function BadgeBlockSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as BadgeBlockProps }))

  return (
    <InspectorSection title="标签样式">
      <FieldRow label="文案">
        <input
          type="text"
          className="cs-input"
          value={props.text ?? ''}
          onChange={(e) => setProp((p: BadgeBlockProps) => (p.text = e.target.value))}
        />
      </FieldRow>
      <SegmentedControl
        label="对齐"
        value={props.align ?? 'left'}
        options={[
          { label: '左', value: 'left' },
          { label: '中', value: 'center' },
          { label: '右', value: 'right' },
        ]}
        onChange={(v) => setProp((p: BadgeBlockProps) => (p.align = v))}
      />
      <ColorField
        label="背景色"
        value={props.bgColor ?? '#f4e6e1'}
        onChange={(v) => setProp((p: BadgeBlockProps) => (p.bgColor = v))}
      />
      <ColorField
        label="文字色"
        value={props.textColor ?? '#bd4322'}
        allowTransparent={false}
        onChange={(v) => setProp((p: BadgeBlockProps) => (p.textColor = v))}
      />
      <NumberSlider
        label="字号"
        value={props.fontSize ?? 11.5}
        min={10}
        max={18}
        step={0.5}
        onChange={(v) => setProp((p: BadgeBlockProps) => (p.fontSize = v))}
      />
      <NumberSlider
        label="圆角"
        value={props.borderRadius ?? 999}
        min={0}
        max={999}
        onChange={(v) => setProp((p: BadgeBlockProps) => (p.borderRadius = v))}
      />
    </InspectorSection>
  )
}

BadgeBlock.craft = {
  displayName: '标签胶囊',
  props: {
    text: '精选推荐',
    bgColor: '#f4e6e1',
    textColor: '#bd4322',
    borderRadius: 999,
    fontSize: 11.5,
    align: 'left',
  },
  related: {
    settings: BadgeBlockSettings,
  },
}
