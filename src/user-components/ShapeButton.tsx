import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useEditor, useNode, type UserComponent } from '@craftjs/core'
import { ImagePlus, ShieldCheck, Upload } from 'lucide-react'
import {
  ColorField,
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from '../components/inspector/Controls'
import { compressImageFile, resolveAssetUrl } from '../utils/assets'
import {
  STICKER_BUTTON_PRESETS,
  VECTOR_SHAPES,
} from '../utils/motionAndShape'

export type VectorShapeId = keyof typeof VECTOR_SHAPES

export interface ShapeButtonProps {
  mode?: 'image' | 'svg'
  // Image sticker mode (true pixel-alpha hit testing)
  imageSrc?: string
  overlayLabel?: string
  overlayTextColor?: string
  size?: number
  hitThreshold?: number
  showHitArea?: boolean
  // SVG vector shape mode (native pointer-events: visiblePainted)
  svgShape?: VectorShapeId
  label?: string
  bgColor?: string
  textColor?: string
  strokeColor?: string
  strokeWidth?: number
  // Shared interaction & layout
  href?: string
  clickMessage?: string
  align?: 'left' | 'center' | 'right'
}

interface AlphaMaskCache {
  width: number
  height: number
  data: Uint8ClampedArray
}

export const ShapeButton: UserComponent<ShapeButtonProps> = ({
  mode = 'image',
  imageSrc = STICKER_BUTTON_PRESETS[0].dataUrl,
  overlayLabel = '',
  overlayTextColor = '#ffffff',
  size = 180,
  hitThreshold = 24,
  showHitArea = false,
  svgShape = 'starburst',
  label = '戳我试试',
  bgColor = '#d9532f',
  textColor = '#ffffff',
  strokeColor = '#16181d',
  strokeWidth = 4,
  href = '#',
  clickMessage = '命中了异形按钮的真实图形区域！',
  align = 'center',
}) => {
  const {
    connectors: { connect, drag },
    actions: { setCustom },
  } = useNode()
  const { enabled } = useEditor((state) => ({ enabled: state.options.enabled }))

  const imgRef = useRef<HTMLImageElement | null>(null)
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const alphaCacheRef = useRef<AlphaMaskCache | null>(null)
  const [isHit, setIsHit] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [hitNotice, setHitNotice] = useState<string | null>(null)
  const noticeTimerRef = useRef<number | null>(null)

  const resolvedSrc = resolveAssetUrl(imageSrc)

  // Inform RenderNode to use contour-hugging drop-shadow selection instead of a boxy outline
  useEffect(() => {
    setCustom((c: Record<string, unknown>) => {
      c.isCustomShape = true
    })
  }, [setCustom])

  // Build offscreen alpha mask whenever image source or threshold changes
  useEffect(() => {
    alphaCacheRef.current = null
    if (mode !== 'image' || !resolvedSrc) return

    let cancelled = false
    const loader = new Image()
    loader.crossOrigin = 'anonymous'
    loader.onload = () => {
      if (cancelled) return
      const w = loader.naturalWidth || 240
      const h = loader.naturalHeight || 240
      const maxDim = 256
      const scale = Math.max(w, h) > maxDim ? maxDim / Math.max(w, h) : 1
      const cw = Math.max(1, Math.round(w * scale))
      const ch = Math.max(1, Math.round(h * scale))
      const offscreen = document.createElement('canvas')
      offscreen.width = cw
      offscreen.height = ch
      const ctx = offscreen.getContext('2d')
      if (!ctx) return
      try {
        ctx.drawImage(loader, 0, 0, cw, ch)
        const imgData = ctx.getImageData(0, 0, cw, ch)
        alphaCacheRef.current = { width: cw, height: ch, data: imgData.data }

        // Optionally render the debug translucent teal hit-area silhouette
        const overlay = maskCanvasRef.current
        if (overlay && showHitArea) {
          overlay.width = cw
          overlay.height = ch
          const octx = overlay.getContext('2d')
          if (octx) {
            const out = octx.createImageData(cw, ch)
            for (let i = 0; i < imgData.data.length; i += 4) {
              const a = imgData.data[i + 3]
              if (a >= hitThreshold) {
                out.data[i] = 15 // #0f766e teal
                out.data[i + 1] = 118
                out.data[i + 2] = 110
                out.data[i + 3] = 200
              }
            }
            octx.putImageData(out, 0, 0)
          }
        }
      } catch {
        // External CORS-tainted image: gracefully fall back to bounding hit test
        alphaCacheRef.current = null
      }
    }
    loader.src = resolvedSrc
    return () => {
      cancelled = true
    }
  }, [mode, resolvedSrc, showHitArea, hitThreshold])

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current)
    }
  }, [])

  const sampleAlphaAtEvent = (e: MouseEvent<HTMLElement>): boolean => {
    const cache = alphaCacheRef.current
    const imgEl = imgRef.current
    if (!cache || !imgEl) return true
    const rect = imgEl.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return false
    const relX = (e.clientX - rect.left) / rect.width
    const relY = (e.clientY - rect.top) / rect.height
    if (relX < 0 || relX > 1 || relY < 0 || relY > 1) return false

    // Account for object-fit: contain letterboxing inside the image box
    const natRatio = cache.width / cache.height
    const boxRatio = rect.width / rect.height
    let u = relX
    let v = relY
    if (boxRatio > natRatio) {
      const renderW = natRatio / boxRatio
      const pad = (1 - renderW) / 2
      u = (relX - pad) / renderW
    } else {
      const renderH = boxRatio / natRatio
      const pad = (1 - renderH) / 2
      v = (relY - pad) / renderH
    }
    if (u < 0 || u > 1 || v < 0 || v > 1) return false

    const px = Math.min(cache.width - 1, Math.max(0, Math.floor(u * cache.width)))
    const py = Math.min(cache.height - 1, Math.max(0, Math.floor(v * cache.height)))
    const alpha = cache.data[(py * cache.width + px) * 4 + 3]
    return alpha >= hitThreshold
  }

  const triggerAction = () => {
    setHitNotice(clickMessage || '已触发异形按钮点击')
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current)
    noticeTimerRef.current = window.setTimeout(() => setHitNotice(null), 1800)
    if (!enabled && href && href !== '#') {
      window.open(href, '_blank', 'noopener,noreferrer')
    }
  }

  const justifyMap = {
    left: 'flex-start',
    center: 'center',
    right: 'flex-end',
  }

  const vectorSpec = VECTOR_SHAPES[svgShape] || VECTOR_SHAPES.starburst

  return (
    <div
      ref={(ref) => {
        if (ref) {
          connect(drag(ref))
        }
      }}
      className="cs-shape-btn-wrap"
      data-cs-custom-hit="true"
      style={{ justifyContent: justifyMap[align], position: 'relative' }}
    >
      {mode === 'image' ? (
        <div
          className={`cs-shape-btn-stage ${isHit ? 'cs-shape-btn-stage--hit' : ''} ${pressed ? 'cs-shape-btn-stage--pressed' : ''}`}
          data-cs-alpha-btn="true"
          data-hit-threshold={hitThreshold}
          data-click-message={clickMessage}
          data-href={href}
          style={{
            width: `${size}px`,
            maxWidth: '100%',
            cursor: isHit ? 'pointer' : 'default',
          }}
          onMouseMove={(e) => {
            const hit = sampleAlphaAtEvent(e)
            if (hit !== isHit) setIsHit(hit)
          }}
          onMouseLeave={() => {
            setIsHit(false)
            setPressed(false)
          }}
          onMouseDown={(e) => {
            if (sampleAlphaAtEvent(e)) setPressed(true)
          }}
          onMouseUp={() => setPressed(false)}
          onClick={(e) => {
            const hit = sampleAlphaAtEvent(e)
            if (!hit) {
              // Transparent corner clicked — do NOT fire button action!
              if (!enabled) e.preventDefault()
              return
            }
            if (!enabled) triggerAction()
            else {
              setHitNotice('已命中透明图的实体区域（透明角不会触发）')
              if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current)
              noticeTimerRef.current = window.setTimeout(() => setHitNotice(null), 1600)
            }
          }}
        >
          <img
            ref={imgRef}
            src={resolvedSrc}
            alt={overlayLabel || '异形图片按钮'}
            draggable={false}
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain',
              display: 'block',
              userSelect: 'none',
            }}
          />
          {showHitArea && (
            <canvas
              ref={maskCanvasRef}
              className="cs-shape-btn-mask-overlay"
              aria-hidden="true"
            />
          )}
          {overlayLabel && (
            <span
              className="cs-shape-btn-label-overlay"
              style={{
                color: overlayTextColor,
                fontSize: `${Math.max(12, Math.round(size * 0.11))}px`,
              }}
            >
              {overlayLabel}
            </span>
          )}
        </div>
      ) : (
        <div
          className={`cs-shape-btn-stage ${pressed ? 'cs-shape-btn-stage--pressed' : ''}`}
          style={{ width: `${size}px`, maxWidth: '100%' }}
        >
          <svg
            viewBox={vectorSpec.viewBox}
            className="cs-shape-btn-svg"
            style={{ width: '100%', height: 'auto' }}
            role="img"
            aria-label={label}
          >
            <path
              d={vectorSpec.d}
              fill={bgColor}
              stroke={strokeWidth > 0 ? strokeColor : 'none'}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
              onMouseDown={() => setPressed(true)}
              onMouseUp={() => setPressed(false)}
              onMouseLeave={() => setPressed(false)}
              onClick={() => triggerAction()}
            />
          </svg>
          <span
            className="cs-shape-btn-label-overlay"
            style={{
              color: textColor,
              fontSize: `${Math.max(12, Math.round(size * 0.11))}px`,
            }}
          >
            {label}
          </span>
        </div>
      )}

      {hitNotice && (
        <div
          style={{
            position: 'absolute',
            bottom: -18,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#0f766e',
            color: '#fff',
            fontSize: 11,
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: 999,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 10,
            boxShadow: '0 4px 12px rgba(15,118,110,0.32)',
          }}
        >
          {hitNotice}
        </div>
      )}
    </div>
  )
}

function ShapeButtonSettings() {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({ props: node.data.props as ShapeButtonProps }))
  const uploadRef = useRef<HTMLInputElement | null>(null)

  const handleUpload = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return
    try {
      const dataUrl = await compressImageFile(file, 800, 0.9, true)
      setProp((p: ShapeButtonProps) => {
        p.mode = 'image'
        p.imageSrc = dataUrl
      })
    } catch {
      // ignore invalid file
    }
  }

  return (
    <>
      <InspectorSection title="异形按钮模式">
        <SegmentedControl
          label="实现方式"
          value={props.mode ?? 'image'}
          options={[
            { label: '图片像素级命中', value: 'image' },
            { label: 'SVG 矢量轮廓', value: 'svg' },
          ]}
          onChange={(v) => setProp((p: ShapeButtonProps) => (p.mode = v))}
        />
        <div className="cs-hit-badge">
          <ShieldCheck size={13} />
          <span>
            {(props.mode ?? 'image') === 'image'
              ? '透明角落自动忽略点击与悬停'
              : '仅 SVG 矢量路径图形可点'}
          </span>
        </div>
      </InspectorSection>

      {(props.mode ?? 'image') === 'image' ? (
        <InspectorSection title="透明图片与可按区域检测">
          <input
            ref={uploadRef}
            type="file"
            accept="image/png,image/webp,image/svg+xml,image/*"
            hidden
            onChange={(e) => {
              void handleUpload(e.target.files?.[0])
              e.target.value = ''
            }}
          />
          <button
            type="button"
            className="cs-btn cs-btn--primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => uploadRef.current?.click()}
          >
            <Upload size={13} />
            <span>上传透明 PNG / WebP / SVG</span>
          </button>

          <FieldRow label="内置异形贴纸快选">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {STICKER_BUTTON_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  title={preset.label}
                  className={`cs-shape-btn ${props.imageSrc === preset.dataUrl ? 'cs-shape-btn--active' : ''}`}
                  onClick={() =>
                    setProp((p: ShapeButtonProps) => (p.imageSrc = preset.dataUrl))
                  }
                >
                  <img
                    src={preset.dataUrl}
                    alt={preset.label}
                    style={{ width: 42, height: 34, objectFit: 'contain' }}
                  />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </FieldRow>

          <FieldRow label="中心叠加文字（可选）">
            <input
              type="text"
              className="cs-input"
              placeholder="若图片自带文字可留空"
              value={props.overlayLabel ?? ''}
              onChange={(e) =>
                setProp((p: ShapeButtonProps) => (p.overlayLabel = e.target.value))
              }
            />
          </FieldRow>

          <NumberSlider
            label="Alpha 命中阈值"
            value={props.hitThreshold ?? 24}
            min={1}
            max={240}
            unit=""
            onChange={(v) =>
              setProp((p: ShapeButtonProps) => (p.hitThreshold = v))
            }
          />

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={props.showHitArea ?? false}
              onChange={(e) =>
                setProp((p: ShapeButtonProps) => (p.showHitArea = e.target.checked))
              }
            />
            <span>显示绿色可点击轮廓预览</span>
          </label>
        </InspectorSection>
      ) : (
        <InspectorSection title="矢量轮廓与配色">
          <div className="cs-chip-grid">
            {(Object.keys(VECTOR_SHAPES) as VectorShapeId[]).map((sid) => (
              <button
                key={sid}
                type="button"
                className={`cs-chip-btn ${props.svgShape === sid ? 'cs-chip-btn--active' : ''}`}
                onClick={() =>
                  setProp((p: ShapeButtonProps) => (p.svgShape = sid))
                }
              >
                {VECTOR_SHAPES[sid].label}
              </button>
            ))}
          </div>
          <FieldRow label="按钮文案">
            <input
              type="text"
              className="cs-input"
              value={props.label ?? ''}
              onChange={(e) =>
                setProp((p: ShapeButtonProps) => (p.label = e.target.value))
              }
            />
          </FieldRow>
          <ColorField
            label="填充色"
            value={props.bgColor ?? '#d9532f'}
            allowTransparent={false}
            onChange={(v) => setProp((p: ShapeButtonProps) => (p.bgColor = v))}
          />
          <ColorField
            label="文字色"
            value={props.textColor ?? '#ffffff'}
            allowTransparent={false}
            onChange={(v) => setProp((p: ShapeButtonProps) => (p.textColor = v))}
          />
          <NumberSlider
            label="描边粗细"
            value={props.strokeWidth ?? 4}
            min={0}
            max={10}
            onChange={(v) =>
              setProp((p: ShapeButtonProps) => (p.strokeWidth = v))
            }
          />
        </InspectorSection>
      )}

      <InspectorSection title="尺寸与点击反馈">
        <NumberSlider
          label="显示尺寸"
          value={props.size ?? 180}
          min={80}
          max={360}
          onChange={(v) => setProp((p: ShapeButtonProps) => (p.size = v))}
        />
        <SegmentedControl
          label="对齐"
          value={props.align ?? 'center'}
          options={[
            { label: '左', value: 'left' },
            { label: '中', value: 'center' },
            { label: '右', value: 'right' },
          ]}
          onChange={(v) => setProp((p: ShapeButtonProps) => (p.align = v))}
        />
        <FieldRow label="点击提示文案">
          <input
            type="text"
            className="cs-input"
            value={props.clickMessage ?? ''}
            onChange={(e) =>
              setProp((p: ShapeButtonProps) => (p.clickMessage = e.target.value))
            }
          />
        </FieldRow>
        <FieldRow label="跳转链接（预览模式生效）">
          <input
            type="text"
            className="cs-input"
            value={props.href ?? '#'}
            onChange={(e) =>
              setProp((p: ShapeButtonProps) => (p.href = e.target.value))
            }
          />
        </FieldRow>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#6b7280' }}>
          <ImagePlus size={13} />
          <span>支持任意不规则透明 PNG/SVG，点击透明角落自动穿透</span>
        </div>
      </InspectorSection>
    </>
  )
}

ShapeButton.craft = {
  displayName: '异形图片按钮',
  custom: {
    isCustomShape: true,
  },
  props: {
    mode: 'image',
    imageSrc: STICKER_BUTTON_PRESETS[0].dataUrl,
    overlayLabel: '',
    overlayTextColor: '#ffffff',
    size: 180,
    hitThreshold: 24,
    showHitArea: false,
    svgShape: 'starburst',
    label: '戳我试试',
    bgColor: '#0f766e',
    textColor: '#ffffff',
    strokeColor: '#16181d',
    strokeWidth: 4,
    href: '#',
    clickMessage: '命中了异形按钮的真实图形区域！',
    align: 'center',
  },
  related: {
    settings: ShapeButtonSettings,
  },
}
