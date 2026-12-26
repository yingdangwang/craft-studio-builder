import { useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface MetricCardProps {
  value?: string
  label?: string
  trend?: string
  accentColor?: string
  bgColor?: string
  textColor?: string
  borderRadius?: number
  align?: 'left' | 'center'
}

export const MetricCard: UserComponent<MetricCardProps> = ({
  value = '98.4%',
  label = '设计系统复用率',
  trend = '较上季度 +14.2%',
  accentColor = '#0f766e',
  bgColor = '#f6f5f1',
  textColor = '#16181d',
  borderRadius = 12,
  align = 'left',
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
      className="cs-metric-card"
      style={{
        padding: '18px 20px',
        background: bgColor,
        color: textColor,
        borderRadius: `${borderRadius}px`,
        border: '1px solid rgba(22, 24, 29, 0.08)',
        textAlign: align,
        alignItems: align === 'center' ? 'center' : 'flex-start',
        width: '100%',
      }}
    >
      <div className="cs-metric-value">{value}</div>
      <div className="cs-metric-label">{label}</div>
      {trend && (
        <div className="cs-metric-trend" style={{ color: accentColor }}>
          {trend}
        </div>
      )}
    </div>
  )
}

function MetricCardSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as MetricCardProps }))

  return (
    <>
      <InspectorSection title="指标内容">
        <FieldRow label="核心数值">
          <input
            type="text"
            className="cs-input"
            value={props.value ?? ''}
            onChange={(e) =>
              setProp((p: MetricCardProps) => (p.value = e.target.value))
            }
          />
        </FieldRow>
        <FieldRow label="指标名称">
          <input
            type="text"
            className="cs-input"
            value={props.label ?? ''}
            onChange={(e) =>
              setProp((p: MetricCardProps) => (p.label = e.target.value))
            }
          />
        </FieldRow>
        <FieldRow label="趋势说明">
          <input
            type="text"
            className="cs-input"
            value={props.trend ?? ''}
            onChange={(e) =>
              setProp((p: MetricCardProps) => (p.trend = e.target.value))
            }
          />
        </FieldRow>
      </InspectorSection>

      <InspectorSection title="配色与对齐">
        <SegmentedControl
          label="对齐"
          value={props.align ?? 'left'}
          options={[
            { label: '左对齐', value: 'left' },
            { label: '居中', value: 'center' },
          ]}
          onChange={(v) => setProp((p: MetricCardProps) => (p.align = v))}
        />
        <ColorField
          label="强调色"
          value={props.accentColor ?? '#0f766e'}
          allowTransparent={false}
          onChange={(v) =>
            setProp((p: MetricCardProps) => (p.accentColor = v))
          }
        />
        <ColorField
          label="背景色"
          value={props.bgColor ?? '#f6f5f1'}
          onChange={(v) => setProp((p: MetricCardProps) => (p.bgColor = v))}
        />
        <ColorField
          label="文字色"
          value={props.textColor ?? '#16181d'}
          allowTransparent={false}
          onChange={(v) => setProp((p: MetricCardProps) => (p.textColor = v))}
        />
        <NumberSlider
          label="圆角"
          value={props.borderRadius ?? 12}
          min={0}
          max={32}
          onChange={(v) =>
            setProp((p: MetricCardProps) => (p.borderRadius = v))
          }
        />
      </InspectorSection>
    </>
  )
}

MetricCard.craft = {
  displayName: '数据指标卡',
  props: {
    value: '98.4%',
    label: '设计系统复用率',
    trend: '较上季度 +14.2%',
    accentColor: '#0f766e',
    bgColor: '#f6f5f1',
    textColor: '#16181d',
    borderRadius: 12,
    align: 'left',
  },
  related: {
    settings: MetricCardSettings,
  },
}
