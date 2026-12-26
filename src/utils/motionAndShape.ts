export type EntranceAnim =
  | 'none'
  | 'fade'
  | 'fade-up'
  | 'fade-down'
  | 'slide-left'
  | 'slide-right'
  | 'zoom-in'
  | 'flip-up'

export type HoverEffect =
  | 'none'
  | 'lift'
  | 'scale'
  | 'tilt'
  | 'bounce'
  | 'shine'

export type AmbientAnim = 'none' | 'float' | 'breathe' | 'wiggle'

export type EasingPreset = 'smooth' | 'spring' | 'snappy' | 'linear'

export interface MotionConfig {
  entrance?: EntranceAnim
  duration?: number
  delay?: number
  easing?: EasingPreset
  hover?: HoverEffect
  ambient?: AmbientAnim
  scrollTrigger?: boolean
}

export type ShapePreset =
  | 'rect'
  | 'pill'
  | 'blob-a'
  | 'blob-b'
  | 'arch'
  | 'pebble'
  | 'hex'
  | 'octagon'
  | 'diamond'
  | 'slant'
  | 'ticket'
  | 'star'

export interface ShapeConfig {
  preset?: ShapePreset
  rotate?: number
}

export const DEFAULT_MOTION: Required<MotionConfig> = {
  entrance: 'none',
  duration: 0.65,
  delay: 0,
  easing: 'spring',
  hover: 'none',
  ambient: 'none',
  scrollTrigger: false,
}

export const DEFAULT_SHAPE: Required<ShapeConfig> = {
  preset: 'rect',
  rotate: 0,
}

export const EASING_MAP: Record<EasingPreset, string> = {
  smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  snappy: 'cubic-bezier(0.2, 0, 0, 1)',
  linear: 'linear',
}

export interface ShapeOptionMeta {
  id: ShapePreset
  label: string
  previewSvg: string
}

export const SHAPE_OPTIONS: ShapeOptionMeta[] = [
  { id: 'rect', label: '标准', previewSvg: 'M4,4 H28 V28 H4 Z' },
  {
    id: 'pill',
    label: '胶囊',
    previewSvg: 'M16,6 H16 A10,10 0 0 1 26,16 A10,10 0 0 1 16,26 H16 A10,10 0 0 1 6,16 A10,10 0 0 1 16,6 Z',
  },
  {
    id: 'blob-a',
    label: '圆斑A',
    previewSvg: 'M24,6 C29,11 30,20 23,26 C16,31 5,28 4,19 C2,11 8,4 16,3 C19,3 22,4 24,6 Z',
  },
  {
    id: 'blob-b',
    label: '圆斑B',
    previewSvg: 'M25,11 C29,18 27,26 19,28 C11,30 4,25 4,16 C4,7 10,3 17,4 C21,5 23,8 25,11 Z',
  },
  {
    id: 'arch',
    label: '拱门',
    previewSvg: 'M5,16 A11,11 0 0 1 27,16 V28 H5 Z',
  },
  {
    id: 'pebble',
    label: '鹅卵石',
    previewSvg: 'M16,3 C24,3 29,9 29,16 C29,24 23,29 15,28 C7,27 3,21 3,14 C3,7 9,3 16,3 Z',
  },
  {
    id: 'hex',
    label: '六边形',
    previewSvg: 'M16,2 L29,9 V23 L16,30 L3,23 V9 Z',
  },
  {
    id: 'octagon',
    label: '八角切角',
    previewSvg: 'M10,3 H22 L29,10 V22 L22,29 H10 L3,22 V10 Z',
  },
  {
    id: 'diamond',
    label: '菱形',
    previewSvg: 'M16,2 L30,16 L16,30 L2,16 Z',
  },
  {
    id: 'slant',
    label: '斜切',
    previewSvg: 'M7,4 H30 L25,28 H2 Z',
  },
  {
    id: 'ticket',
    label: '票券',
    previewSvg: 'M3,7 H29 V13 A3,3 0 0 0 29,19 V25 H3 V19 A3,3 0 0 0 3,13 Z',
  },
  {
    id: 'star',
    label: '星爆',
    previewSvg: 'M16,2 L19.8,8.5 L27.2,7.2 L25.5,14.5 L30,20.5 L22.8,22.2 L19.5,29 L13.5,24.8 L6.2,27.2 L7.5,19.8 L2,14.5 L9.2,12.2 L10.5,4.8 Z',
  },
]

export const ENTRANCE_OPTIONS: { id: EntranceAnim; label: string }[] = [
  { id: 'none', label: '无动画' },
  { id: 'fade', label: '柔和淡入' },
  { id: 'fade-up', label: '上滑浮现' },
  { id: 'fade-down', label: '下滑落入' },
  { id: 'slide-left', label: '左侧滑入' },
  { id: 'slide-right', label: '右侧滑入' },
  { id: 'zoom-in', label: '弹性放大' },
  { id: 'flip-up', label: '立体翻转' },
]

export const HOVER_OPTIONS: { id: HoverEffect; label: string }[] = [
  { id: 'none', label: '无' },
  { id: 'lift', label: '抬升' },
  { id: 'scale', label: '放大' },
  { id: 'tilt', label: '微倾斜' },
  { id: 'bounce', label: '轻跳' },
  { id: 'shine', label: '光泽扫过' },
]

export const AMBIENT_OPTIONS: { id: AmbientAnim; label: string }[] = [
  { id: 'none', label: '无' },
  { id: 'float', label: '轻盈漂浮' },
  { id: 'breathe', label: '柔和呼吸' },
  { id: 'wiggle', label: '俏皮摇摆' },
]

/**
 * Built-in transparent SVG artwork stickers encoded as Data URIs so users
 * can immediately experience exact pixel-alpha hit testing on image buttons!
 */
export interface StickerButtonPreset {
  id: string
  label: string
  dataUrl: string
}

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const STICKER_BUTTON_PRESETS: StickerButtonPreset[] = [
  {
    id: 'starburst-cta',
    label: '星爆印章',
    dataUrl: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <defs>
    <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f26b42"/>
      <stop offset="100%" stop-color="#d94226"/>
    </linearGradient>
  </defs>
  <path d="M120 8 L142 36 L177 24 L183 60 L218 68 L207 103 L232 128 L207 153 L218 188 L183 196 L177 232 L142 220 L120 236 L98 220 L63 232 L57 196 L22 188 L33 153 L8 128 L33 103 L22 68 L57 60 L63 24 L98 36 Z" fill="url(#g1)" stroke="#16181d" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="120" cy="126" r="68" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.5" stroke-dasharray="6 6"/>
  <text x="120" y="121" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="25" font-weight="800" letter-spacing="1">立即出发</text>
  <text x="120" y="148" text-anchor="middle" fill="rgba(255,255,255,0.9)" font-family="system-ui, sans-serif" font-size="12" font-weight="700" letter-spacing="2">EXPLORE</text>
</svg>`),
  },
  {
    id: 'cloud-sticker',
    label: '云朵气泡',
    dataUrl: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 180" width="280" height="180">
  <path d="M74 146 C36 146 14 126 14 98 C14 75 30 57 52 53 C58 26 83 12 114 12 C137 12 156 22 167 39 C176 34 188 32 199 34 C224 38 242 57 244 80 C259 86 268 100 268 115 C268 135 251 146 224 146 Z" fill="#0f766e" stroke="#16181d" stroke-width="5" stroke-linejoin="round"/>
  <text x="141" y="96" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="24" font-weight="800">点击试试看</text>
  <text x="141" y="122" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="system-ui, sans-serif" font-size="12" font-weight="600">透明角不可点</text>
</svg>`),
  },
  {
    id: 'pebble-badge',
    label: '鹅卵石徽章',
    dataUrl: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 170" width="260" height="170">
  <path d="M134 14 C198 10 246 42 246 92 C246 138 198 160 124 158 C56 156 12 128 14 82 C16 38 66 18 134 14 Z" fill="#f5b841" stroke="#16181d" stroke-width="5"/>
  <text x="130" y="84" text-anchor="middle" fill="#16181d" font-family="system-ui, sans-serif" font-size="23" font-weight="800">预约创意 Demo</text>
  <text x="130" y="112" text-anchor="middle" fill="#4e5460" font-family="system-ui, sans-serif" font-size="12" font-weight="700">ALPHA HIT-TEST</text>
</svg>`),
  },
]

export const VECTOR_SHAPES: Record<
  'blob' | 'starburst' | 'cloud' | 'arch' | 'hex' | 'slant',
  { label: string; viewBox: string; d: string }
> = {
  blob: {
    label: '有机圆斑',
    viewBox: '0 0 220 120',
    d: 'M116 8 C172 4 214 26 212 64 C210 100 166 116 108 114 C48 112 8 92 8 58 C8 22 58 12 116 8 Z',
  },
  starburst: {
    label: '星爆徽章',
    viewBox: '0 0 200 200',
    d: 'M100 8 L119 31 L149 21 L154 51 L183 58 L173 87 L193 108 L172 128 L181 157 L151 163 L144 192 L115 180 L95 194 L77 174 L48 184 L43 154 L15 147 L26 118 L7 97 L28 77 L19 48 L49 42 L56 13 L85 25 Z',
  },
  cloud: {
    label: '云朵气泡',
    viewBox: '0 0 240 130',
    d: 'M62 110 C28 110 10 93 10 70 C10 52 24 38 44 35 C50 15 72 6 98 6 C118 6 135 14 145 27 C153 23 163 22 173 24 C194 27 209 42 211 60 C223 65 230 76 230 88 C230 103 216 110 194 110 Z',
  },
  arch: {
    label: '拱门按钮',
    viewBox: '0 0 180 140',
    d: 'M12 88 A78 74 0 0 1 168 88 V130 H12 Z',
  },
  hex: {
    label: '六边形',
    viewBox: '0 0 220 120',
    d: 'M36 10 H184 L212 60 L184 110 H36 L8 60 Z',
  },
  slant: {
    label: '斜切标签',
    viewBox: '0 0 220 90',
    d: 'M24 10 H212 L192 80 H8 Z',
  },
}

/**
 * Trigger a replay event caught by RenderNode so CSS entrance animations restart cleanly.
 */
export function triggerReplayMotion(nodeId?: string) {
  window.dispatchEvent(
    new CustomEvent('cs-replay-motion', { detail: { nodeId: nodeId || null } }),
  )
}
