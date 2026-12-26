export interface StudioAsset {
  url: string
  label: string
}

export const STUDIO_GALLERY: StudioAsset[] = [
  { url: 'assets/studio-workspace.jpg', label: '建筑工作室桌面' },
  { url: 'assets/product-speaker.jpg', label: '胡桃木无线音箱' },
  { url: 'assets/product-camera.jpg', label: '复古旁轴相机' },
  { url: 'assets/architecture-gallery.jpg', label: '洞石美术馆中庭' },
]

export function resolveAssetUrl(url: string | undefined): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('//')
  ) {
    return trimmed
  }
  try {
    return new URL(trimmed, window.location.href).href
  } catch {
    return trimmed
  }
}

export function compressImageFile(
  file: File,
  maxWidth = 1200,
  quality = 0.82,
  preserveAlpha = false,
): Promise<string> {
  return new Promise((resolve, reject) => {
    // Keep SVG files untouched so vector paths and transparency remain lossless.
    if (preserveAlpha && file.type === 'image/svg+xml') {
      const svgReader = new FileReader()
      svgReader.onerror = () => reject(new Error('读取 SVG 失败'))
      svgReader.onload = () => resolve(String(svgReader.result || ''))
      svgReader.readAsDataURL(file)
      return
    }

    const reader = new FileReader()
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.onload = () => {
      const src = typeof reader.result === 'string' ? reader.result : ''
      if (!src) {
        reject(new Error('图片数据为空'))
        return
      }
      const img = new Image()
      img.onerror = () => reject(new Error('无法解析图片'))
      img.onload = () => {
        const ratio = img.width > maxWidth ? maxWidth / img.width : 1
        const w = Math.max(1, Math.round(img.width * ratio))
        const h = Math.max(1, Math.round(img.height * ratio))
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(src)
          return
        }
        ctx.drawImage(img, 0, 0, w, h)
        try {
          const keepTransparency =
            preserveAlpha || file.type === 'image/png' || file.type === 'image/webp'
          if (keepTransparency) {
            resolve(canvas.toDataURL('image/png'))
          } else {
            resolve(canvas.toDataURL('image/jpeg', quality))
          }
        } catch {
          resolve(src)
        }
      }
      img.src = src
    }
    reader.readAsDataURL(file)
  })
}

export type ShadowSize = 'none' | 'sm' | 'md' | 'lg'

export function shadowToCss(size: ShadowSize | undefined): string {
  switch (size) {
    case 'sm':
      return '0 1px 3px rgba(15, 18, 24, 0.06), 0 4px 12px rgba(15, 18, 24, 0.04)'
    case 'md':
      return '0 8px 24px rgba(15, 18, 24, 0.08), 0 2px 6px rgba(15, 18, 24, 0.04)'
    case 'lg':
      return '0 18px 40px rgba(15, 18, 24, 0.14), 0 4px 12px rgba(15, 18, 24, 0.06)'
    case 'none':
    default:
      return 'none'
  }
}
