import { useEffect, useState, type ElementType } from 'react'
import { useEditor, useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface HeadingProps {
  text?: string
  tag?: 'h1' | 'h2' | 'h3'
  fontSize?: number
  fontWeight?: 500 | 600 | 700 | 800
  lineHeight?: number
  letterSpacing?: number
  color?: string
  textAlign?: 'left' | 'center' | 'right'
  marginBottom?: number
}

export const Heading: UserComponent<HeadingProps> = ({
  text = '双击直接编辑标题文字',
  tag = 'h2',
  fontSize = 32,
  fontWeight = 800,
  lineHeight = 1.2,
  letterSpacing = -0.02,
  color = '#16181d',
  textAlign = 'left',
  marginBottom = 0,
}) => {
  const {
    connectors: { connect, drag },
    selected,
    actions: { setProp },
  } = useNode((node) => ({ selected: node.events.selected }))
  const { enabled } = useEditor((state) => ({ enabled: state.options.enabled }))
  const [editable, setEditable] = useState(false)

  useEffect(() => {
    if (!selected) setEditable(false)
  }, [selected])

  const Tag = tag as ElementType

  return (
    <Tag
      ref={(ref: HTMLElement | null) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      contentEditable={enabled && editable}
      suppressContentEditableWarning
      className={enabled && editable ? 'cs-editable-active' : undefined}
      onDoubleClick={() => {
        if (enabled) setEditable(true)
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        const next = e.currentTarget.innerText
        setProp((p: HeadingProps) => {
          p.text = next
        })
        setEditable(false)
      }}
      style={{
        margin: 0,
        marginBottom: `${marginBottom}px`,
        fontSize: `${fontSize}px`,
        fontWeight,
        lineHeight,
        letterSpacing: `${letterSpacing}em`,
        color,
        textAlign,
        wordBreak: 'break-word',
      }}
    >
      {text}
    </Tag>
  )
}

function HeadingSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as HeadingProps }))

  return (
    <>
      <InspectorSection title="标题内容">
        <FieldRow label="文本（也可在画布双击编辑）">
          <textarea
            className="cs-textarea"
            value={props.text ?? ''}
            onChange={(e) => setProp((p: HeadingProps) => (p.text = e.target.value))}
          />
        </FieldRow>
        <SegmentedControl
          label="语义标签"
          value={props.tag ?? 'h2'}
          options={[
            { label: 'H1', value: 'h1' },
            { label: 'H2', value: 'h2' },
            { label: 'H3', value: 'h3' },
          ]}
          onChange={(v) => setProp((p: HeadingProps) => (p.tag = v))}
        />
      </InspectorSection>

      <InspectorSection title="排版与配色">
        <NumberSlider
          label="字号大小"
          value={props.fontSize ?? 32}
          min={16}
          max={72}
          onChange={(v) => setProp((p: HeadingProps) => (p.fontSize = v))}
        />
        <SegmentedControl
          label="字重"
          value={props.fontWeight ?? 800}
          options={[
            { label: '500', value: 500 },
            { label: '600', value: 600 },
            { label: '700', value: 700 },
            { label: '800', value: 800 },
          ]}
          onChange={(v) => setProp((p: HeadingProps) => (p.fontWeight = v))}
        />
        <NumberSlider
          label="行高"
          value={props.lineHeight ?? 1.2}
          min={0.95}
          max={2}
          step={0.05}
          unit=""
          onChange={(v) => setProp((p: HeadingProps) => (p.lineHeight = v))}
        />
        <SegmentedControl
          label="对齐方式"
          value={props.textAlign ?? 'left'}
          options={[
            { label: '左', value: 'left' },
            { label: '中', value: 'center' },
            { label: '右', value: 'right' },
          ]}
          onChange={(v) => setProp((p: HeadingProps) => (p.textAlign = v))}
        />
        <ColorField
          label="文字颜色"
          value={props.color ?? '#16181d'}
          allowTransparent={false}
          onChange={(v) => setProp((p: HeadingProps) => (p.color = v))}
        />
        <NumberSlider
          label="下边距"
          value={props.marginBottom ?? 0}
          min={0}
          max={64}
          onChange={(v) => setProp((p: HeadingProps) => (p.marginBottom = v))}
        />
      </InspectorSection>
    </>
  )
}

Heading.craft = {
  displayName: '标题文本',
  props: {
    text: '自由排版，所见即所得',
    tag: 'h2',
    fontSize: 32,
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: -0.02,
    color: '#16181d',
    textAlign: 'left',
    marginBottom: 0,
  },
  related: {
    settings: HeadingSettings,
  },
}
