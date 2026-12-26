import type { CSSProperties } from 'react'
import { useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface MarqueeBlockProps {
  itemsText?: string
  speed?: number
  direction?: 'left' | 'right'
  pauseOnHover?: boolean
  fontSize?: number
  paddingY?: number
  bgColor?: string
  textColor?: string
  borderRadius?: number
}

export const MarqueeBlock: UserComponent<MarqueeBlockProps> = ({
  itemsText = '非方正有机造型,透明图 Alpha 精确点击区域,通用入场与悬停动效面板,无缝滚动跑马灯,导出 HTML 保留动画',
  speed = 20,
  direction = 'left',
  pauseOnHover = true,
  fontSize = 15,
  paddingY = 14,
  bgColor = '#16181d',
  textColor = '#f6f5f1',
  borderRadius = 999,
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()

  const items = (itemsText || '')
    .split(/[，,|]/)
    .map((s) => s.trim())
    .filter(Boolean)

  const displayItems = items.length > 0 ? items : ['无缝滚动跑马灯']

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      className="cs-marquee-wrap"
      data-pause={pauseOnHover ? 'true' : 'false'}
      style={
        {
          '--cs-marquee-dur': `${speed}s`,
          background: bgColor,
          color: textColor,
          padding: `${paddingY}px 0`,
          borderRadius: `${borderRadius}px`,
          fontSize: `${fontSize}px`,
        } as CSSProperties
      }
    >
      <div
        className={`cs-marquee-track ${direction === 'right' ? 'cs-marquee-track--reverse' : ''}`}
      >
        {[0, 1].map((dup) => (
          <div key={dup} style={{ display: 'flex', alignItems: 'center' }}>
            {displayItems.map((text, idx) => (
              <span key={`${dup}-${idx}`} className="cs-marquee-item">
                <span>{text}</span>
                <span className="cs-marquee-sep">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function MarqueeBlockSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as MarqueeBlockProps }))

  return (
    <>
      <InspectorSection title="跑马灯内容">
        <FieldRow label="滚动文案（用逗号分隔）">
          <textarea
            className="cs-textarea"
            rows={3}
            value={props.itemsText ?? ''}
            onChange={(e) =>
              setProp((p: MarqueeBlockProps) => (p.itemsText = e.target.value))
            }
          />
        </FieldRow>
        <NumberSlider
          label="循环耗时（越小越快）"
          value={props.speed ?? 20}
          min={6}
          max={45}
          unit="s"
          onChange={(v) => setProp((p: MarqueeBlockProps) => (p.speed = v))}
        />
        <SegmentedControl
          label="滚动方向"
          value={props.direction ?? 'left'}
          options={[
            { label: '向左', value: 'left' },
            { label: '向右', value: 'right' },
          ]}
          onChange={(v) =>
            setProp((p: MarqueeBlockProps) => (p.direction = v))
          }
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={props.pauseOnHover ?? true}
            onChange={(e) =>
              setProp(
                (p: MarqueeBlockProps) => (p.pauseOnHover = e.target.checked),
              )
            }
          />
          <span>悬停暂停滚动</span>
        </label>
      </InspectorSection>

      <InspectorSection title="样式与配色">
        <NumberSlider
          label="字号"
          value={props.fontSize ?? 15}
          min={12}
          max={32}
          onChange={(v) =>
            setProp((p: MarqueeBlockProps) => (p.fontSize = v))
          }
        />
        <NumberSlider
          label="上下留白"
          value={props.paddingY ?? 14}
          min={6}
          max={40}
          onChange={(v) =>
            setProp((p: MarqueeBlockProps) => (p.paddingY = v))
          }
        />
        <NumberSlider
          label="圆角"
          value={props.borderRadius ?? 999}
          min={0}
          max={999}
          onChange={(v) =>
            setProp((p: MarqueeBlockProps) => (p.borderRadius = v))
          }
        />
        <ColorField
          label="背景色"
          value={props.bgColor ?? '#16181d'}
          allowTransparent={false}
          onChange={(v) =>
            setProp((p: MarqueeBlockProps) => (p.bgColor = v))
          }
        />
        <ColorField
          label="文字色"
          value={props.textColor ?? '#f6f5f1'}
          allowTransparent={false}
          onChange={(v) =>
            setProp((p: MarqueeBlockProps) => (p.textColor = v))
          }
        />
      </InspectorSection>
    </>
  )
}

MarqueeBlock.craft = {
  displayName: '无缝跑马灯',
  props: {
    itemsText:
      '非方正有机造型,透明图 Alpha 精确点击区域,通用入场与悬停动效面板,无缝滚动跑马灯,导出 HTML 保留动画',
    speed: 20,
    direction: 'left',
    pauseOnHover: true,
    fontSize: 15,
    paddingY: 14,
    bgColor: '#16181d',
    textColor: '#f6f5f1',
    borderRadius: 999,
  },
  related: {
    settings: MarqueeBlockSettings,
  },
}
