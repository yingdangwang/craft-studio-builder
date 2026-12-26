import { useRef, type ChangeEvent } from 'react'
import { useEditor } from '@craftjs/core'
import {
  Code2,
  Download,
  Eye,
  Monitor,
  PencilLine,
  Play,
  Redo2,
  Shapes,
  Smartphone,
  Tablet,
  Undo2,
  Upload,
} from 'lucide-react'
import { triggerReplayMotion } from '../../utils/motionAndShape'
import { exportStaticHtml } from '../../utils/nodeHelpers'

export type ViewportMode = 'desktop' | 'tablet' | 'mobile'
export type TemplateId = 'creative' | 'saas' | 'ecommerce' | 'portfolio' | 'blank'

interface TopbarProps {
  viewport: ViewportMode
  onViewportChange: (v: ViewportMode) => void
  templateId: TemplateId
  onTemplateChange: (t: TemplateId) => void
  onImportJson: (jsonText: string) => void
  onToast: (msg: string) => void
}

export function Topbar({
  viewport,
  onViewportChange,
  templateId,
  onTemplateChange,
  onImportJson,
  onToast,
}: TopbarProps) {
  const fileRef = useRef<HTMLInputElement | null>(null)
  const { enabled, canUndo, canRedo, actions, query } = useEditor((state, q) => ({
    enabled: state.options.enabled,
    canUndo: q.history.canUndo(),
    canRedo: q.history.canRedo(),
  }))

  const handleExportJson = () => {
    const serialized = query.serialize()
    const blob = new Blob([serialized], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'craft-studio-layout.json'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
    onToast('已导出 JSON 布局文件 craft-studio-layout.json')
  }

  const handleExportHtml = () => {
    const el = document.getElementById('cs-canvas-root')
    if (!el) return
    exportStaticHtml(el, 'Craft Studio 页面')
    onToast('已导出独立静态页面 craft-studio-page.html')
  }

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onImportJson(String(reader.result || ''))
    reader.readAsText(file, 'utf-8')
  }

  return (
    <header className="cs-topbar">
      <div className="cs-topbar-group">
        <div className="cs-brand">
          <span className="cs-brand-mark">
            <Shapes size={15} />
          </span>
          <span className="cs-brand-name">Craft Studio</span>
          <span className="cs-brand-badge">高自由度</span>
        </div>

        <div className="cs-select-wrap">
          <label htmlFor="cs-template-select">模板</label>
          <select
            id="cs-template-select"
            value={templateId}
            onChange={(e) => onTemplateChange(e.target.value as TemplateId)}
          >
            <option value="creative">创意异形动效页</option>
            <option value="saas">SaaS 产品落地页</option>
            <option value="ecommerce">电商美学专题页</option>
            <option value="portfolio">设计工作室作品集</option>
            <option value="blank">空白自由画布</option>
          </select>
        </div>
      </div>

      <div className="cs-topbar-group">
        <div className="cs-seg-group" role="group" aria-label="画布视口切换">
          <button
            type="button"
            className={`cs-seg-btn ${viewport === 'desktop' ? 'cs-seg-btn--active' : ''}`}
            onClick={() => onViewportChange('desktop')}
            title="桌面视口"
          >
            <Monitor size={13} />
            <span>桌面</span>
          </button>
          <button
            type="button"
            className={`cs-seg-btn ${viewport === 'tablet' ? 'cs-seg-btn--active' : ''}`}
            onClick={() => onViewportChange('tablet')}
            title="平板 768px"
          >
            <Tablet size={13} />
            <span>平板</span>
          </button>
          <button
            type="button"
            className={`cs-seg-btn ${viewport === 'mobile' ? 'cs-seg-btn--active' : ''}`}
            onClick={() => onViewportChange('mobile')}
            title="手机 390px"
          >
            <Smartphone size={13} />
            <span>手机</span>
          </button>
        </div>

        <div style={{ display: 'inline-flex', gap: 4 }}>
          <button
            type="button"
            className="cs-icon-btn"
            disabled={!canUndo}
            title="撤销 (Ctrl+Z)"
            onClick={() => actions.history.undo()}
          >
            <Undo2 size={14} />
          </button>
          <button
            type="button"
            className="cs-icon-btn"
            disabled={!canRedo}
            title="重做 (Ctrl+Shift+Z)"
            onClick={() => actions.history.redo()}
          >
            <Redo2 size={14} />
          </button>
        </div>
      </div>

      <div className="cs-topbar-group">
        <button
          id="cs-btn-replay-all"
          type="button"
          className="cs-btn"
          title="重放整页入场动效"
          onClick={() => {
            triggerReplayMotion()
            onToast('已重放整页入场动效')
          }}
        >
          <Play size={12} />
          <span>重放动效</span>
        </button>

        <button
          id="cs-btn-preview-toggle"
          type="button"
          className={`cs-btn ${!enabled ? 'cs-btn--primary' : ''}`}
          onClick={() =>
            actions.setOptions((opts) => {
              opts.enabled = !opts.enabled
            })
          }
        >
          {enabled ? <Eye size={13} /> : <PencilLine size={13} />}
          <span>{enabled ? '预览' : '返回编辑'}</span>
        </button>

        <button
          id="cs-btn-export-html"
          type="button"
          className="cs-btn"
          title="导出独立静态 HTML"
          onClick={handleExportHtml}
        >
          <Code2 size={13} />
          <span>导出 HTML</span>
        </button>

        <button
          id="cs-btn-export-json"
          type="button"
          className="cs-btn"
          title="导出 Craft JSON"
          onClick={handleExportJson}
        >
          <Download size={13} />
          <span>JSON</span>
        </button>

        <button
          id="cs-btn-import-json"
          type="button"
          className="cs-btn"
          title="导入 Craft JSON"
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={13} />
          <span>导入</span>
        </button>

        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={handleImportFile}
        />
      </div>
    </header>
  )
}
