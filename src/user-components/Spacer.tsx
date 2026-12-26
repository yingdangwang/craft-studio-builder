import { useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface SpacerProps {
  height?: number
  showLine?: boolean
  lineStyle?: 'solid' | 'dashed'
  lineColor?: string
}

export const Spacer: UserComponent<SpacerProps> = ({
  height = 24,
  showLine = true,
  lineStyle = 'solid',
  lineColor = '#e2e0da',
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
      style={{
        height: `${height}px`,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {showLine && (
        <div
          style={{
            width: '100%',
            borderTop: `1px ${lineStyle} ${lineColor}`,
          }}
        />
      )}
    </div>
  )
}

function SpacerSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as SpacerProps }))

  return (
    <InspectorSection title="留白与分割线">
      <NumberSlider
        label="高度"
        value={props.height ?? 24}
        min={8}
        max={160}
        onChange={(v) => setProp((p: SpacerProps) => (p.height = v))}
      />
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600 }}>
        <input
          type="checkbox"
          checked={props.showLine ?? true}
          onChange={(e) =>
            setProp((p: SpacerProps) => (p.showLine = e.target.checked))
          }
        />
        <span>显示水平分割线</span>
      </label>
      {(props.showLine ?? true) && (
        <>
          <SegmentedControl
            label="线条样式"
            value={props.lineStyle ?? 'solid'}
            options={[
              { label: '实线', value: 'solid' },
              { label: '虚线', value: 'dashed' },
            ]}
            onChange={(v) => setProp((p: SpacerProps) => (p.lineStyle = v))}
          />
          <ColorField
            label="线条颜色"
            value={props.lineColor ?? '#e2e0da'}
            allowTransparent={false}
            onChange={(v) => setProp((p: SpacerProps) => (p.lineColor = v))}
          />
        </>
      )}
    </InspectorSection>
  )
}

Spacer.craft = {
  displayName: '留白分割',
  props: {
    height: 24,
    showLine: true,
    lineStyle: 'solid',
    lineColor: '#e2e0da',
  },
  related: {
    settings: SpacerSettings,
  },
}
