import { Element, useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'
import { Container } from './Container'

export interface ColumnsProps {
  columns?: 2 | 3 | 4
  ratio?: 'equal' | '1:2' | '2:1' | '1:2:1'
  gap?: number
  paddingY?: number
  paddingX?: number
  background?: string
  borderRadius?: number
}

function getTemplateColumns(
  columns: 2 | 3 | 4,
  ratio: ColumnsProps['ratio'],
): string {
  if (columns === 2) {
    if (ratio === '1:2') return 'minmax(0, 1fr) minmax(0, 2fr)'
    if (ratio === '2:1') return 'minmax(0, 2fr) minmax(0, 1fr)'
    return 'repeat(2, minmax(0, 1fr))'
  }
  if (columns === 3) {
    if (ratio === '1:2:1') return 'minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)'
    return 'repeat(3, minmax(0, 1fr))'
  }
  return 'repeat(4, minmax(0, 1fr))'
}

export const Columns: UserComponent<ColumnsProps> = ({
  columns = 2,
  ratio = 'equal',
  gap = 20,
  paddingY = 12,
  paddingX = 0,
  background = 'transparent',
  borderRadius = 0,
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      className="cs-columns-grid"
      data-cols={columns}
      style={{
        gridTemplateColumns: getTemplateColumns(columns, ratio),
        gap: `${gap}px`,
        padding: `${paddingY}px ${paddingX}px`,
        background,
        borderRadius: `${borderRadius}px`,
      }}
    >
      <Element
        id="col-1"
        is={Container}
        canvas
        paddingTop={12}
        paddingRight={12}
        paddingBottom={12}
        paddingLeft={12}
        minHeight={72}
      />
      <Element
        id="col-2"
        is={Container}
        canvas
        paddingTop={12}
        paddingRight={12}
        paddingBottom={12}
        paddingLeft={12}
        minHeight={72}
      />
      {columns >= 3 && (
        <Element
          id="col-3"
          is={Container}
          canvas
          paddingTop={12}
          paddingRight={12}
          paddingBottom={12}
          paddingLeft={12}
          minHeight={72}
        />
      )}
      {columns >= 4 && (
        <Element
          id="col-4"
          is={Container}
          canvas
          paddingTop={12}
          paddingRight={12}
          paddingBottom={12}
          paddingLeft={12}
          minHeight={72}
        />
      )}
    </div>
  )
}

function ColumnsSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as ColumnsProps }))

  return (
    <>
      <InspectorSection title="栅格结构">
        <SegmentedControl
          label="分栏数量"
          value={props.columns ?? 2}
          options={[
            { label: '2 栏', value: 2 },
            { label: '3 栏', value: 3 },
            { label: '4 栏', value: 4 },
          ]}
          onChange={(v) => setProp((p: ColumnsProps) => (p.columns = v))}
        />
        <FieldRow label="列宽比例">
          <select
            className="cs-select"
            value={props.ratio ?? 'equal'}
            onChange={(e) =>
              setProp(
                (p: ColumnsProps) =>
                  (p.ratio = e.target.value as ColumnsProps['ratio']),
              )
            }
          >
            <option value="equal">等分宽</option>
            <option value="1:2">左窄右宽 (1 : 2)</option>
            <option value="2:1">左宽右窄 (2 : 1)</option>
            <option value="1:2:1">三栏聚焦 (1 : 2 : 1)</option>
          </select>
        </FieldRow>
        <NumberSlider
          label="栏间距 Gap"
          value={props.gap ?? 20}
          min={0}
          max={64}
          onChange={(v) => setProp((p: ColumnsProps) => (p.gap = v))}
        />
      </InspectorSection>

      <InspectorSection title="外观与留白">
        <NumberSlider
          label="上下内边距"
          value={props.paddingY ?? 12}
          min={0}
          max={80}
          onChange={(v) => setProp((p: ColumnsProps) => (p.paddingY = v))}
        />
        <NumberSlider
          label="左右内边距"
          value={props.paddingX ?? 0}
          min={0}
          max={80}
          onChange={(v) => setProp((p: ColumnsProps) => (p.paddingX = v))}
        />
        <ColorField
          label="背景颜色"
          value={props.background ?? 'transparent'}
          onChange={(v) => setProp((p: ColumnsProps) => (p.background = v))}
        />
        <NumberSlider
          label="圆角大小"
          value={props.borderRadius ?? 0}
          min={0}
          max={40}
          onChange={(v) => setProp((p: ColumnsProps) => (p.borderRadius = v))}
        />
      </InspectorSection>
    </>
  )
}

Columns.craft = {
  displayName: '多栏栅格',
  props: {
    columns: 2,
    ratio: 'equal',
    gap: 20,
    paddingY: 12,
    paddingX: 0,
    background: 'transparent',
    borderRadius: 0,
  },
  related: {
    settings: ColumnsSettings,
  },
}
