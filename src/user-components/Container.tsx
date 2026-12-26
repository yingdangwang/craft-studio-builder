import type { ReactNode } from 'react'
import { useEditor, useNode, type UserComponent } from '@craftjs/core'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
  SpacingEditor,
} from '../components/inspector/Controls'
import { shadowToCss, type ShadowSize } from '../utils/assets'

export interface ContainerProps {
  direction?: 'column' | 'row'
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between'
  align?: 'stretch' | 'flex-start' | 'center' | 'flex-end'
  wrap?: 'nowrap' | 'wrap'
  gap?: number
  width?: string
  minHeight?: number
  paddingTop?: number
  paddingRight?: number
  paddingBottom?: number
  paddingLeft?: number
  marginTop?: number
  marginBottom?: number
  background?: string
  borderWidth?: number
  borderColor?: string
  borderRadius?: number
  shadow?: ShadowSize
  opacity?: number
  children?: ReactNode
}

export const Container: UserComponent<ContainerProps> = ({
  direction = 'column',
  justify = 'flex-start',
  align = 'stretch',
  wrap = 'nowrap',
  gap = 12,
  width = '100%',
  minHeight = 40,
  paddingTop = 16,
  paddingRight = 16,
  paddingBottom = 16,
  paddingLeft = 16,
  marginTop = 0,
  marginBottom = 0,
  background = 'transparent',
  borderWidth = 0,
  borderColor = '#e2e0da',
  borderRadius = 0,
  shadow = 'none',
  opacity = 100,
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
      className={direction === 'row' ? 'cs-flex-row' : undefined}
      style={{
        display: 'flex',
        flexDirection: direction,
        justifyContent: justify,
        alignItems: align,
        flexWrap: wrap,
        gap: `${gap}px`,
        width,
        minHeight: minHeight > 0 ? `${minHeight}px` : undefined,
        padding: `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px`,
        marginTop: `${marginTop}px`,
        marginBottom: `${marginBottom}px`,
        background,
        border: borderWidth > 0 ? `${borderWidth}px solid ${borderColor}` : 'none',
        borderRadius: `${borderRadius}px`,
        boxShadow: shadowToCss(shadow),
        opacity: opacity / 100,
        boxSizing: 'border-box',
        minWidth: 0,
      }}
    >
      {children}
      {isEmpty && enabled && (
        <div className="cs-empty-dropzone">拖入任意组件到此自由容器</div>
      )}
    </div>
  )
}

function ContainerSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as ContainerProps }))

  return (
    <>
      <InspectorSection title="Flex 布局">
        <SegmentedControl
          label="排列方向"
          value={props.direction ?? 'column'}
          options={[
            { label: '纵向', value: 'column' },
            { label: '横向', value: 'row' },
          ]}
          onChange={(v) => setProp((p: ContainerProps) => (p.direction = v))}
        />
        <FieldRow label="主轴对齐">
          <select
            className="cs-select"
            value={props.justify ?? 'flex-start'}
            onChange={(e) =>
              setProp(
                (p: ContainerProps) =>
                  (p.justify = e.target.value as ContainerProps['justify']),
              )
            }
          >
            <option value="flex-start">起始对齐</option>
            <option value="center">居中对齐</option>
            <option value="flex-end">末尾对齐</option>
            <option value="space-between">两端分布</option>
          </select>
        </FieldRow>
        <FieldRow label="交叉轴对齐">
          <select
            className="cs-select"
            value={props.align ?? 'stretch'}
            onChange={(e) =>
              setProp(
                (p: ContainerProps) =>
                  (p.align = e.target.value as ContainerProps['align']),
              )
            }
          >
            <option value="stretch">拉伸填满</option>
            <option value="flex-start">顶部 / 左侧</option>
            <option value="center">居中</option>
            <option value="flex-end">底部 / 右侧</option>
          </select>
        </FieldRow>
        <SegmentedControl
          label="自动换行"
          value={props.wrap ?? 'nowrap'}
          options={[
            { label: '不换行', value: 'nowrap' },
            { label: '换行', value: 'wrap' },
          ]}
          onChange={(v) => setProp((p: ContainerProps) => (p.wrap = v))}
        />
        <NumberSlider
          label="子项间距 Gap"
          value={props.gap ?? 12}
          min={0}
          max={80}
          onChange={(v) => setProp((p: ContainerProps) => (p.gap = v))}
        />
      </InspectorSection>

      <InspectorSection title="尺寸与间距">
        <div className="cs-field-row-2">
          <FieldRow label="宽度">
            <input
              type="text"
              className="cs-input"
              value={props.width ?? '100%'}
              onChange={(e) =>
                setProp((p: ContainerProps) => (p.width = e.target.value))
              }
            />
          </FieldRow>
          <FieldRow label="最小高 px">
            <input
              type="number"
              className="cs-input"
              min={0}
              max={1200}
              value={props.minHeight ?? 40}
              onChange={(e) =>
                setProp(
                  (p: ContainerProps) => (p.minHeight = Number(e.target.value) || 0),
                )
              }
            />
          </FieldRow>
        </div>
        <SpacingEditor
          label="内边距 Padding"
          top={props.paddingTop ?? 16}
          right={props.paddingRight ?? 16}
          bottom={props.paddingBottom ?? 16}
          left={props.paddingLeft ?? 16}
          onChange={(side, val) =>
            setProp((p: ContainerProps) => {
              if (side === 'top') p.paddingTop = val
              if (side === 'right') p.paddingRight = val
              if (side === 'bottom') p.paddingBottom = val
              if (side === 'left') p.paddingLeft = val
            })
          }
        />
        <div className="cs-field-row-2">
          <FieldRow label="上外边距">
            <input
              type="number"
              className="cs-input"
              min={0}
              max={160}
              value={props.marginTop ?? 0}
              onChange={(e) =>
                setProp(
                  (p: ContainerProps) => (p.marginTop = Number(e.target.value) || 0),
                )
              }
            />
          </FieldRow>
          <FieldRow label="下外边距">
            <input
              type="number"
              className="cs-input"
              min={0}
              max={160}
              value={props.marginBottom ?? 0}
              onChange={(e) =>
                setProp(
                  (p: ContainerProps) =>
                    (p.marginBottom = Number(e.target.value) || 0),
                )
              }
            />
          </FieldRow>
        </div>
      </InspectorSection>

      <InspectorSection title="外观与边框">
        <ColorField
          label="背景颜色"
          value={props.background ?? 'transparent'}
          onChange={(v) => setProp((p: ContainerProps) => (p.background = v))}
        />
        <NumberSlider
          label="圆角大小"
          value={props.borderRadius ?? 0}
          min={0}
          max={48}
          onChange={(v) => setProp((p: ContainerProps) => (p.borderRadius = v))}
        />
        <NumberSlider
          label="边框粗细"
          value={props.borderWidth ?? 0}
          min={0}
          max={6}
          onChange={(v) => setProp((p: ContainerProps) => (p.borderWidth = v))}
        />
        {(props.borderWidth ?? 0) > 0 && (
          <ColorField
            label="边框颜色"
            value={props.borderColor ?? '#e2e0da'}
            allowTransparent={false}
            onChange={(v) => setProp((p: ContainerProps) => (p.borderColor = v))}
          />
        )}
        <SegmentedControl
          label="阴影层级"
          value={props.shadow ?? 'none'}
          options={[
            { label: '无', value: 'none' },
            { label: '轻', value: 'sm' },
            { label: '中', value: 'md' },
            { label: '重', value: 'lg' },
          ]}
          onChange={(v) => setProp((p: ContainerProps) => (p.shadow = v))}
        />
        <NumberSlider
          label="不透明度"
          value={props.opacity ?? 100}
          min={10}
          max={100}
          unit="%"
          onChange={(v) => setProp((p: ContainerProps) => (p.opacity = v))}
        />
      </InspectorSection>
    </>
  )
}

Container.craft = {
  displayName: '自由容器',
  props: {
    direction: 'column',
    justify: 'flex-start',
    align: 'stretch',
    wrap: 'nowrap',
    gap: 12,
    width: '100%',
    minHeight: 40,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 16,
    paddingLeft: 16,
    marginTop: 0,
    marginBottom: 0,
    background: 'transparent',
    borderWidth: 0,
    borderColor: '#e2e0da',
    borderRadius: 0,
    shadow: 'none',
    opacity: 100,
  },
  related: {
    settings: ContainerSettings,
  },
}
