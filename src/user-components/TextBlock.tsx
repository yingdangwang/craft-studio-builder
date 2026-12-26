import { useEffect, useState } from 'react'
import { useEditor, useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface TextBlockProps {
  text?: string
  fontSize?: number
  fontWeight?: 400 | 500 | 600
  lineHeight?: number
  color?: string
  textAlign?: 'left' | 'center' | 'right'
  maxWidth?: string
}

export const TextBlock: UserComponent<TextBlockProps> = ({
  text = '双击即可直接修改段落内容，或在右侧面板精细调整字号、行高、颜色与对齐方式。',
  fontSize = 15,
  fontWeight = 400,
  lineHeight = 1.65,
  color = '#4e5460',
  textAlign = 'left',
  maxWidth = '100%',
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

  return (
    <p
      ref={(ref) => {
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
      onBlur={(e) => {
        const next = e.currentTarget.innerText
        setProp((p: TextBlockProps) => {
          p.text = next
        })
        setEditable(false)
      }}
      style={{
        margin: 0,
        fontSize: `${fontSize}px`,
        fontWeight,
        lineHeight,
        color,
        textAlign,
        maxWidth,
        alignSelf: textAlign === 'center' ? 'center' : undefined,
        wordBreak: 'break-word',
      }}
    >
      {text}
    </p>
  )
}

function TextBlockSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as TextBlockProps }))

  return (
    <>
      <InspectorSection title="段落内容">
        <FieldRow label="文字内容（支持双击画布直接编辑）">
          <textarea
            className="cs-textarea"
            rows={4}
            value={props.text ?? ''}
            onChange={(e) =>
              setProp((p: TextBlockProps) => (p.text = e.target.value))
            }
          />
        </FieldRow>
      </InspectorSection>
      <InspectorSection title="字体与对齐">
        <NumberSlider
          label="字号"
          value={props.fontSize ?? 15}
          min={12}
          max={28}
          onChange={(v) => setProp((p: TextBlockProps) => (p.fontSize = v))}
        />
        <SegmentedControl
          label="字重"
          value={props.fontWeight ?? 400}
          options={[
            { label: '常规 400', value: 400 },
            { label: '中等 500', value: 500 },
            { label: '半粗 600', value: 600 },
          ]}
          onChange={(v) => setProp((p: TextBlockProps) => (p.fontWeight = v))}
        />
        <NumberSlider
          label="行高"
          value={props.lineHeight ?? 1.65}
          min={1.1}
          max={2.4}
          step={0.05}
          unit=""
          onChange={(v) => setProp((p: TextBlockProps) => (p.lineHeight = v))}
        />
        <SegmentedControl
          label="对齐方式"
          value={props.textAlign ?? 'left'}
          options={[
            { label: '左', value: 'left' },
            { label: '中', value: 'center' },
            { label: '右', value: 'right' },
          ]}
          onChange={(v) => setProp((p: TextBlockProps) => (p.textAlign = v))}
        />
        <ColorField
          label="文字颜色"
          value={props.color ?? '#4e5460'}
          allowTransparent={false}
          onChange={(v) => setProp((p: TextBlockProps) => (p.color = v))}
        />
        <FieldRow label="最大宽度（如 640px 或 100%）">
          <input
            type="text"
            className="cs-input"
            value={props.maxWidth ?? '100%'}
            onChange={(e) =>
              setProp((p: TextBlockProps) => (p.maxWidth = e.target.value))
            }
          />
        </FieldRow>
      </InspectorSection>
    </>
  )
}

TextBlock.craft = {
  displayName: '段落文字',
  props: {
    text: '双击即可直接修改段落内容，或在右侧面板精细调整字号、行高、颜色与对齐方式。',
    fontSize: 15,
    fontWeight: 400,
    lineHeight: 1.65,
    color: '#4e5460',
    textAlign: 'left',
    maxWidth: '100%',
  },
  related: {
    settings: TextBlockSettings,
  },
}
