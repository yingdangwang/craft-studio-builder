import { useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'

export interface ButtonBlockProps {
  label?: string
  href?: string
  variant?: 'solid' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  bgColor?: string
  textColor?: string
  borderRadius?: number
  align?: 'left' | 'center' | 'right'
  fullWidth?: boolean
}

export const ButtonBlock: UserComponent<ButtonBlockProps> = ({
  label = '立即体验',
  href = '#',
  variant = 'solid',
  size = 'md',
  bgColor = '#d9532f',
  textColor = '#ffffff',
  borderRadius = 9,
  align = 'left',
  fullWidth = false,
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()

  const paddingMap = {
    sm: '7px 14px',
    md: '10px 20px',
    lg: '13px 26px',
  }
  const fontSizeMap = {
    sm: 12.5,
    md: 14,
    lg: 15.5,
  }

  const justifyMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  }

  const btnStyle =
    variant === 'outline'
      ? {
          background: 'transparent',
          color: bgColor,
          borderColor: bgColor,
        }
      : variant === 'ghost'
        ? {
            background: 'rgba(22, 24, 29, 0.06)',
            color: textColor === '#ffffff' ? '#16181d' : textColor,
            borderColor: 'transparent',
          }
        : {
            background: bgColor,
            color: textColor,
            borderColor: bgColor,
          }

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      style={{
        display: 'flex',
        justifyContent: justifyMap[align],
        width: '100%',
      }}
    >
      <a
        href={href || '#'}
        className="cs-canvas-btn"
        onClick={(e) => {
          if (!href || href === '#') e.preventDefault()
        }}
        style={{
          ...btnStyle,
          padding: paddingMap[size],
          fontSize: `${fontSizeMap[size]}px`,
          borderRadius: `${borderRadius}px`,
          width: fullWidth ? '100%' : undefined,
        }}
      >
        {label}
      </a>
    </div>
  )
}

function ButtonBlockSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as ButtonBlockProps }))

  return (
    <>
      <InspectorSection title="按钮文案与链接">
        <FieldRow label="文案">
          <input
            type="text"
            className="cs-input"
            value={props.label ?? ''}
            onChange={(e) =>
              setProp((p: ButtonBlockProps) => (p.label = e.target.value))
            }
          />
        </FieldRow>
        <FieldRow label="跳转链接">
          <input
            type="text"
            className="cs-input"
            value={props.href ?? '#'}
            onChange={(e) =>
              setProp((p: ButtonBlockProps) => (p.href = e.target.value))
            }
          />
        </FieldRow>
      </InspectorSection>

      <InspectorSection title="外观与尺寸">
        <SegmentedControl
          label="样式"
          value={props.variant ?? 'solid'}
          options={[
            { label: '填充', value: 'solid' },
            { label: '描边', value: 'outline' },
            { label: '柔和', value: 'ghost' },
          ]}
          onChange={(v) => setProp((p: ButtonBlockProps) => (p.variant = v))}
        />
        <SegmentedControl
          label="尺寸"
          value={props.size ?? 'md'}
          options={[
            { label: '小', value: 'sm' },
            { label: '中', value: 'md' },
            { label: '大', value: 'lg' },
          ]}
          onChange={(v) => setProp((p: ButtonBlockProps) => (p.size = v))}
        />
        <SegmentedControl
          label="对齐"
          value={props.align ?? 'left'}
          options={[
            { label: '左', value: 'left' },
            { label: '中', value: 'center' },
            { label: '右', value: 'right' },
          ]}
          onChange={(v) => setProp((p: ButtonBlockProps) => (p.align = v))}
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={props.fullWidth ?? false}
            onChange={(e) =>
              setProp((p: ButtonBlockProps) => (p.fullWidth = e.target.checked))
            }
          />
          <span>铺满容器宽度</span>
        </label>
        <ColorField
          label="主色"
          value={props.bgColor ?? '#d9532f'}
          allowTransparent={false}
          onChange={(v) => setProp((p: ButtonBlockProps) => (p.bgColor = v))}
        />
        <ColorField
          label="文字色"
          value={props.textColor ?? '#ffffff'}
          allowTransparent={false}
          onChange={(v) => setProp((p: ButtonBlockProps) => (p.textColor = v))}
        />
        <NumberSlider
          label="圆角"
          value={props.borderRadius ?? 9}
          min={0}
          max={40}
          onChange={(v) =>
            setProp((p: ButtonBlockProps) => (p.borderRadius = v))
          }
        />
      </InspectorSection>
    </>
  )
}

ButtonBlock.craft = {
  displayName: '自由按钮',
  props: {
    label: '立即体验',
    href: '#',
    variant: 'solid',
    size: 'md',
    bgColor: '#d9532f',
    textColor: '#ffffff',
    borderRadius: 9,
    align: 'left',
    fullWidth: false,
  },
  related: {
    settings: ButtonBlockSettings,
  },
}
