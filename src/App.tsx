import { useCallback, useEffect, useRef, useState } from 'react'
import { Editor, ROOT_NODE, useEditor } from '@craftjs/core'
import { CheckCircle2, Layers, LayoutGrid } from 'lucide-react'
import { LayerTree } from './components/editor/LayerTree'
import { RenderNode } from './components/editor/RenderNode'
import { SettingsPanel } from './components/editor/SettingsPanel'
import { Topbar, type TemplateId, type ViewportMode } from './components/editor/Topbar'
import { Toolbox } from './components/editor/Toolbox'
import { StarterTemplateFrame } from './templates/StarterTemplates'
import { studioResolver } from './user-components'
import { duplicateNode } from './utils/nodeHelpers'

const STORAGE_KEY = 'craft-studio-builder:v2'

function StudioWorkspace({
  viewport,
  onViewportChange,
  templateId,
  onTemplateChange,
  savedJson,
  onImportJson,
  onToast,
}: {
  viewport: ViewportMode
  onViewportChange: (v: ViewportMode) => void
  templateId: TemplateId
  onTemplateChange: (t: TemplateId) => void
  savedJson: string | null
  onImportJson: (text: string) => void
  onToast: (msg: string) => void
}) {
  const [leftTab, setLeftTab] = useState<'toolbox' | 'layers'>('toolbox')
  const { enabled, actions, query } = useEditor((state) => ({
    enabled: state.options.enabled,
  }))

  // Keyboard shortcuts: Ctrl/Cmd+Z undo, Ctrl/Cmd+Shift+Z redo, Delete/Backspace, Ctrl/Cmd+D duplicate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      if (isTyping || !enabled) return

      const mod = e.metaKey || e.ctrlKey
      if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        if (query.history.canUndo()) {
          e.preventDefault()
          actions.history.undo()
        }
        return
      }
      if (mod && (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))) {
        if (query.history.canRedo()) {
          e.preventDefault()
          actions.history.redo()
        }
        return
      }
      if (mod && e.key.toLowerCase() === 'd') {
        const selectedId = query.getEvent('selected').first()
        if (selectedId && selectedId !== ROOT_NODE) {
          e.preventDefault()
          duplicateNode(query, actions, selectedId)
          onToast('已复制选中模块')
        }
        return
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const selectedId = query.getEvent('selected').first()
        if (selectedId && selectedId !== ROOT_NODE && query.node(selectedId).isDeletable()) {
          e.preventDefault()
          actions.delete(selectedId)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [actions, query, enabled, onToast])

  const shellCls =
    viewport === 'mobile'
      ? 'cs-frame-shell cs-frame-shell--mobile'
      : viewport === 'tablet'
        ? 'cs-frame-shell cs-frame-shell--tablet'
        : 'cs-frame-shell'

  return (
    <div className="cs-app">
      <Topbar
        viewport={viewport}
        onViewportChange={onViewportChange}
        templateId={templateId}
        onTemplateChange={onTemplateChange}
        onImportJson={onImportJson}
        onToast={onToast}
      />

      <div className="cs-workspace">
        {enabled && (
          <aside className="cs-sidebar-left">
            <div className="cs-tabs">
              <button
                type="button"
                className={`cs-tab-btn ${leftTab === 'toolbox' ? 'cs-tab-btn--active' : ''}`}
                onClick={() => setLeftTab('toolbox')}
              >
                <LayoutGrid size={13} />
                <span>组件库</span>
              </button>
              <button
                type="button"
                className={`cs-tab-btn ${leftTab === 'layers' ? 'cs-tab-btn--active' : ''}`}
                onClick={() => setLeftTab('layers')}
              >
                <Layers size={13} />
                <span>图层树</span>
              </button>
            </div>
            <div className="cs-sidebar-scroll">
              {leftTab === 'toolbox' ? (
                <Toolbox onInserted={(label) => onToast(`已插入「${label}」`)} />
              ) : (
                <LayerTree />
              )}
            </div>
          </aside>
        )}

        <main
          id="cs-canvas-stage"
          className={`cs-stage ${!enabled ? 'cs-stage--preview' : ''}`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && enabled) {
              actions.clearEvents()
            }
          }}
        >
          <div className="cs-viewport-label">
            <span>
              {viewport === 'desktop'
                ? '桌面画布（最大 1180px）'
                : viewport === 'tablet'
                  ? '平板预览（768px）'
                  : '手机预览（390px）'}
            </span>
            <span>·</span>
            <span>{enabled ? '双击文字直接改字，拖拽容器自由嵌套' : '纯净预览模式'}</span>
          </div>

          <div id="cs-canvas-root" className={shellCls}>
            <StarterTemplateFrame templateId={templateId} savedJson={savedJson} />
          </div>
        </main>

        {enabled && <SettingsPanel />}
      </div>
    </div>
  )
}

export default function App() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop')
  const [templateId, setTemplateId] = useState<TemplateId>('creative')
  const [savedJson, setSavedJson] = useState<string | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      return raw && raw.length > 2 ? raw : null
    } catch {
      return null
    }
  })
  const [editorKey, setEditorKey] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const handleTemplateChange = useCallback(
    (next: TemplateId) => {
      setTemplateId(next)
      setSavedJson(null)
      try {
        window.localStorage.removeItem(STORAGE_KEY)
      } catch {
        // ignore storage errors
      }
      setEditorKey((k) => k + 1)
      showToast('已切换模板并重置画布')
    },
    [showToast],
  )

  const handleImportJson = useCallback(
    (jsonText: string) => {
      try {
        const parsed = JSON.parse(jsonText)
        if (!parsed || typeof parsed !== 'object' || !parsed.ROOT) {
          showToast('JSON 缺少 ROOT 节点，无法导入')
          return
        }
        const normalized = JSON.stringify(parsed)
        setSavedJson(normalized)
        try {
          window.localStorage.setItem(STORAGE_KEY, normalized)
        } catch {
          // ignore storage quota errors
        }
        setEditorKey((k) => k + 1)
        showToast('已成功导入 Craft.js 布局 JSON')
      } catch {
        showToast('JSON 解析失败，请检查文件格式')
      }
    },
    [showToast],
  )

  return (
    <>
      <Editor
        key={editorKey}
        resolver={studioResolver}
        onRender={RenderNode}
        onNodesChange={(query) => {
          try {
            const json = query.serialize()
            if (json && json.length > 2) {
              window.localStorage.setItem(STORAGE_KEY, json)
            }
          } catch {
            // ignore storage errors
          }
        }}
      >
        <StudioWorkspace
          viewport={viewport}
          onViewportChange={setViewport}
          templateId={templateId}
          onTemplateChange={handleTemplateChange}
          savedJson={savedJson}
          onImportJson={handleImportJson}
          onToast={showToast}
        />
      </Editor>

      {toast && (
        <div className="cs-toast" role="status" aria-live="polite">
          <CheckCircle2 size={14} color="#34d399" />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
