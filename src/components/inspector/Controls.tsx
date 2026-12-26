import { useRef, type ReactNode } from 'react'
import { ImagePlus, Trash2, Upload } from 'lucide-react'
import {
  STUDIO_GALLERY,
  compressImageFile,
  resolveAssetUrl,
} from '../../utils/assets'

export function InspectorSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="cs-ins-section">
      <div className="cs-ins-section-title">{title}</div>
      {children}
    </div>
  )
}

export function FieldRow({
  label,
  valueLabel,
  children,
}: {
  label: string
  valueLabel?: string | number
  children: ReactNode
}) {
  return (
    <div className="cs-field">
      <div className="cs-field-label">
        <span>{label}</span>
        {valueLabel !== undefined && (
          <span className="cs-field-val">{valueLabel}</span>
        )}
      </div>
      {children}
    </div>
  )
}

export function NumberSlider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = 'px',
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (value: number) => void
}) {
  return (
    <FieldRow label={label} valueLabel={`${value}${unit}`}>
      <input
        type="range"
        className="cs-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </FieldRow>
  )
}

export function SegmentedControl<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { label: string; value: T }[]
  onChange: (value: T) => void
}) {
  return (
    <FieldRow label={label}>
      <div className="cs-seg-group" style={{ width: '100%' }}>
        {options.map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            className={`cs-seg-btn ${value === opt.value ? 'cs-seg-btn--active' : ''}`}
            style={{ flex: 1, padding: '0 4px', fontSize: 11.5 }}
            onClick={() => onChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </FieldRow>
  )
}

const SWATCHES = [
  '#ffffff',
  '#f6f5f1',
  '#16181d',
  '#d9532f',
  '#0f766e',
  '#1d4ed8',
  '#b45309',
  '#4e5460',
]

export function ColorField({
  label,
  value,
  allowTransparent = true,
  onChange,
}: {
  label: string
  value: string
  allowTransparent?: boolean
  onChange: (value: string) => void
}) {
  const safeHex =
    value && value.startsWith('#') && (value.length === 7 || value.length === 4)
      ? value
      : '#ffffff'

  return (
    <FieldRow label={label} valueLabel={value === 'transparent' ? '透明' : value}>
      <div className="cs-color-row">
        <input
          type="color"
          className="cs-color-native"
          value={safeHex.length === 7 ? safeHex : '#ffffff'}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
        />
        <input
          type="text"
          className="cs-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <div className="cs-swatch-strip">
        {allowTransparent && (
          <button
            type="button"
            title="透明"
            aria-label="设为透明"
            className={`cs-swatch cs-swatch--transparent ${value === 'transparent' ? 'cs-swatch--active' : ''}`}
            onClick={() => onChange('transparent')}
          />
        )}
        {SWATCHES.map((hex) => (
          <button
            key={hex}
            type="button"
            title={hex}
            aria-label={`选择颜色 ${hex}`}
            className={`cs-swatch ${value?.toLowerCase() === hex ? 'cs-swatch--active' : ''}`}
            style={{ background: hex }}
            onClick={() => onChange(hex)}
          />
        ))}
      </div>
    </FieldRow>
  )
}

export function SpacingEditor({
  label,
  top,
  right,
  bottom,
  left,
  onChange,
}: {
  label: string
  top: number
  right: number
  bottom: number
  left: number
  onChange: (side: 'top' | 'right' | 'bottom' | 'left', val: number) => void
}) {
  const sides: { key: 'top' | 'right' | 'bottom' | 'left'; label: string; val: number }[] = [
    { key: 'top', label: '上', val: top },
    { key: 'right', label: '右', val: right },
    { key: 'bottom', label: '下', val: bottom },
    { key: 'left', label: '左', val: left },
  ]
  return (
    <FieldRow label={label} valueLabel="px">
      <div className="cs-spacing-grid">
        {sides.map((s) => (
          <label key={s.key} className="cs-spacing-cell">
            <span>{s.label}</span>
            <input
              type="number"
              min={0}
              max={200}
              value={s.val}
              onChange={(e) => onChange(s.key, Math.max(0, Number(e.target.value) || 0))}
            />
          </label>
        ))}
      </div>
    </FieldRow>
  )
}

export function ImagePickerField({
  label = '图片素材',
  value,
  onChange,
}: {
  label?: string
  value: string
  onChange: (val: string) => void
}) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const preview = resolveAssetUrl(value)

  const handleFile = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return
    try {
      const dataUrl = await compressImageFile(file, 1200, 0.82)
      onChange(dataUrl)
    } catch {
      // ignore invalid image
    }
  }

  return (
    <FieldRow label={label}>
      <div
        className="cs-img-preview"
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          void handleFile(e.dataTransfer.files?.[0])
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
      >
        {preview ? (
          <img src={preview} alt={label} />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6b7280', fontSize: 12 }}>
            <ImagePlus size={16} />
            <span>点击或拖入上传图片</span>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          void handleFile(e.target.files?.[0])
          e.target.value = ''
        }}
      />

      <div style={{ display: 'flex', gap: 6 }}>
        <button
          type="button"
          className="cs-btn"
          style={{ flex: 1, justifyContent: 'center', height: 28 }}
          onClick={() => inputRef.current?.click()}
        >
          <Upload size={12} />
          <span>上传本地图片</span>
        </button>
        {value && (
          <button
            type="button"
            className="cs-icon-btn"
            style={{ width: 28, height: 28 }}
            title="清除图片"
            onClick={() => onChange('')}
          >
            <Trash2 size={13} />
          </button>
        )}
      </div>

      <input
        type="text"
        className="cs-input"
        placeholder="或输入图片 URL (https://...)"
        value={value?.startsWith('data:') ? '（已上传本地图片）' : value}
        onChange={(e) => {
          if (!e.target.value.startsWith('（已上传本地图片')) {
            onChange(e.target.value)
          }
        }}
      />

      <div className="cs-img-gallery">
        {STUDIO_GALLERY.map((asset) => (
          <button
            key={asset.url}
            type="button"
            title={asset.label}
            className={`cs-img-thumb ${value === asset.url ? 'cs-img-thumb--active' : ''}`}
            onClick={() => onChange(asset.url)}
          >
            <img src={resolveAssetUrl(asset.url)} alt={asset.label} />
          </button>
        ))}
      </div>
    </FieldRow>
  )
}
