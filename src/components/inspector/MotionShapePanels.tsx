import { Play, RotateCcw } from 'lucide-react'
import {
  AMBIENT_OPTIONS,
  DEFAULT_MOTION,
  DEFAULT_SHAPE,
  ENTRANCE_OPTIONS,
  HOVER_OPTIONS,
  SHAPE_OPTIONS,
  triggerReplayMotion,
  type MotionConfig,
  type ShapeConfig,
} from '../../utils/motionAndShape'
import {
  FieldRow,
  InspectorSection,
  NumberSlider,
  SegmentedControl,
} from './Controls'

export function MotionPanel({
  nodeId,
  value,
  onChange,
}: {
  nodeId: string
  value: MotionConfig | undefined
  onChange: (next: MotionConfig) => void
}) {
  const m = { ...DEFAULT_MOTION, ...(value || {}) }

  const update = <K extends keyof MotionConfig>(key: K, val: MotionConfig[K]) => {
    onChange({ ...m, [key]: val })
    if (key === 'entrance' || key === 'duration' || key === 'delay' || key === 'easing') {
      window.setTimeout(() => triggerReplayMotion(nodeId), 20)
    }
  }

  return (
    <>
      <InspectorSection title="入场动画">
        <div className="cs-chip-grid">
          {ENTRANCE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`cs-chip-btn ${m.entrance === opt.id ? 'cs-chip-btn--active' : ''}`}
              onClick={() => update('entrance', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <NumberSlider
          label="动画时长"
          value={m.duration}
          min={0.2}
          max={2}
          step={0.05}
          unit="s"
          onChange={(v) => update('duration', v)}
        />
        <NumberSlider
          label="启动延迟"
          value={m.delay}
          min={0}
          max={1.5}
          step={0.05}
          unit="s"
          onChange={(v) => update('delay', v)}
        />
        <SegmentedControl
          label="缓动节奏"
          value={m.easing}
          options={[
            { label: '平滑', value: 'smooth' },
            { label: '弹性', value: 'spring' },
            { label: '利落', value: 'snappy' },
            { label: '匀速', value: 'linear' },
          ]}
          onChange={(v) => update('easing', v)}
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={m.scrollTrigger}
            onChange={(e) => update('scrollTrigger', e.target.checked)}
          />
          <span>预览/导出时滚动入视口再触发</span>
        </label>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="cs-btn cs-btn--primary"
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => triggerReplayMotion(nodeId)}
          >
            <Play size={12} />
            <span>重放此元素动效</span>
          </button>
          <button
            type="button"
            className="cs-icon-btn"
            title="重置动效"
            onClick={() => onChange({ ...DEFAULT_MOTION })}
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </InspectorSection>

      <InspectorSection title="悬停微交互（Hover）">
        <div className="cs-chip-grid">
          {HOVER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`cs-chip-btn ${m.hover === opt.id ? 'cs-chip-btn--active' : ''}`}
              onClick={() => update('hover', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </InspectorSection>

      <InspectorSection title="常驻循环动效">
        <div className="cs-chip-grid">
          {AMBIENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`cs-chip-btn ${m.ambient === opt.id ? 'cs-chip-btn--active' : ''}`}
              onClick={() => update('ambient', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <FieldRow label="提示">
          <div style={{ fontSize: 11, color: '#6b7280', lineHeight: 1.5 }}>
            所有入场、悬停与循环动效均为纯 CSS 实现，点击顶栏「导出 HTML」后同样完整保留动画。
          </div>
        </FieldRow>
      </InspectorSection>
    </>
  )
}

export function ShapePanel({
  value,
  onChange,
}: {
  value: ShapeConfig | undefined
  onChange: (next: ShapeConfig) => void
}) {
  const s = { ...DEFAULT_SHAPE, ...(value || {}) }

  return (
    <>
      <InspectorSection title="非方正造型预设（同步裁剪可点击区域）">
        <div className="cs-shape-grid">
          {SHAPE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`cs-shape-btn ${s.preset === opt.id ? 'cs-shape-btn--active' : ''}`}
              onClick={() => onChange({ ...s, preset: opt.id })}
            >
              <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
                <path
                  d={opt.previewSvg}
                  fill="currentColor"
                  opacity={s.preset === opt.id ? 0.92 : 0.24}
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
        <div style={{ fontSize: 11, color: '#0f766e', lineHeight: 1.5, background: 'rgba(15,118,110,0.08)', padding: '7px 9px', borderRadius: 7 }}>
          使用 CSS <code>clip-path</code> 与有机圆角裁剪，<strong>视觉轮廓与鼠标可按区域同步贴合</strong>，透明角落不会再误触。
        </div>
      </InspectorSection>

      <InspectorSection title="旋转角度">
        <NumberSlider
          label="整体旋转"
          value={s.rotate}
          min={-18}
          max={18}
          step={1}
          unit="°"
          onChange={(v) => onChange({ ...s, rotate: v })}
        />
        <button
          type="button"
          className="cs-btn"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => onChange({ ...DEFAULT_SHAPE })}
        >
          <RotateCcw size={12} />
          <span>恢复标准矩形</span>
        </button>
      </InspectorSection>
    </>
  )
}
