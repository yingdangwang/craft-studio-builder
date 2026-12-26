import { useNode, type UserComponent } from '@craftjs/core'
import {
  FieldRow,
  ImagePickerField,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'
import { resolveAssetUrl, shadowToCss, type ShadowSize } from '../utils/assets'

export interface ImageBlockProps {
  src?: string
  alt?: string
  aspectRatio?: 'auto' | '16/9' | '4/3' | '1/1' | '3/4'
  objectFit?: 'cover' | 'contain'
  widthPercent?: number
  borderRadius?: number
  shadow?: ShadowSize
  caption?: string
}

export const ImageBlock: UserComponent<ImageBlockProps> = ({
  src = 'assets/studio-workspace.jpg',
  alt = '图片展示',
  aspectRatio = '16/9',
  objectFit = 'cover',
  widthPercent = 100,
  borderRadius = 12,
  shadow = 'sm',
  caption = '',
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()

  return (
    <figure
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      className="cs-img-figure"
      style={{ alignItems: 'center', minWidth: 0, maxWidth: '100%' }}
    >
      <div
        style={{
          width: `${widthPercent}%`,
          aspectRatio: aspectRatio === 'auto' ? undefined : aspectRatio,
          borderRadius: `${borderRadius}px`,
          overflow: 'hidden',
          boxShadow: shadowToCss(shadow),
          background: '#efeee9',
        }}
      >
        <img
          src={resolveAssetUrl(src)}
          alt={alt}
          style={{
            width: '100%',
            height: aspectRatio === 'auto' ? 'auto' : '100%',
            objectFit,
            display: 'block',
          }}
        />
      </div>
      {caption && <figcaption className="cs-img-caption">{caption}</figcaption>}
    </figure>
  )
}

function ImageBlockSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as ImageBlockProps }))

  return (
    <>
      <InspectorSection title="图片来源">
        <ImagePickerField
          label="图片（支持本地上传 / URL / 图库）"
          value={props.src ?? 'assets/studio-workspace.jpg'}
          onChange={(v) => setProp((p: ImageBlockProps) => (p.src = v))}
        />
        <FieldRow label="替代文本 (alt)">
          <input
            type="text"
            className="cs-input"
            value={props.alt ?? ''}
            onChange={(e) => setProp((p: ImageBlockProps) => (p.alt = e.target.value))}
          />
        </FieldRow>
        <FieldRow label="图注（可选）">
          <input
            type="text"
            className="cs-input"
            value={props.caption ?? ''}
            onChange={(e) =>
              setProp((p: ImageBlockProps) => (p.caption = e.target.value))
            }
          />
        </FieldRow>
      </InspectorSection>

      <InspectorSection title="尺寸与裁切">
        <FieldRow label="画面比例">
          <select
            className="cs-select"
            value={props.aspectRatio ?? '16/9'}
            onChange={(e) =>
              setProp(
                (p: ImageBlockProps) =>
                  (p.aspectRatio = e.target.value as ImageBlockProps['aspectRatio']),
              )
            }
          >
            <option value="auto">原始比例</option>
            <option value="16/9">横幅 16:9</option>
            <option value="4/3">经典 4:3</option>
            <option value="1/1">方图 1:1</option>
            <option value="3/4">竖图 3:4</option>
          </select>
        </FieldRow>
        <SegmentedControl
          label="填充模式"
          value={props.objectFit ?? 'cover'}
          options={[
            { label: '裁切铺满', value: 'cover' },
            { label: '完整保留', value: 'contain' },
          ]}
          onChange={(v) => setProp((p: ImageBlockProps) => (p.objectFit = v))}
        />
        <NumberSlider
          label="相对宽度"
          value={props.widthPercent ?? 100}
          min={20}
          max={100}
          unit="%"
          onChange={(v) =>
            setProp((p: ImageBlockProps) => (p.widthPercent = v))
          }
        />
        <NumberSlider
          label="圆角"
          value={props.borderRadius ?? 12}
          min={0}
          max={40}
          onChange={(v) =>
            setProp((p: ImageBlockProps) => (p.borderRadius = v))
          }
        />
        <SegmentedControl
          label="阴影"
          value={props.shadow ?? 'sm'}
          options={[
            { label: '无', value: 'none' },
            { label: '轻', value: 'sm' },
            { label: '中', value: 'md' },
            { label: '重', value: 'lg' },
          ]}
          onChange={(v) => setProp((p: ImageBlockProps) => (p.shadow = v))}
        />
      </InspectorSection>
    </>
  )
}

ImageBlock.craft = {
  displayName: '自由图片',
  props: {
    src: 'assets/studio-workspace.jpg',
    alt: '工作室实拍',
    aspectRatio: '16/9',
    objectFit: 'cover',
    widthPercent: 100,
    borderRadius: 12,
    shadow: 'sm',
    caption: '',
  },
  related: {
    settings: ImageBlockSettings,
  },
}
