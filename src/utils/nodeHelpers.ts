import type { Node, NodeId, NodeTree, useEditorReturnType } from '@craftjs/core'

type QueryApi = useEditorReturnType['query']
type ActionsApi = useEditorReturnType['actions']

function generateNodeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `cs-${crypto.randomUUID().slice(0, 8)}`
  }
  return `cs-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * Deep-clone a Craft.js node and its entire child + linkedNode subtree,
 * remapping every internal node ID cleanly before inserting beside the source.
 */
export function duplicateNode(
  query: QueryApi,
  actions: ActionsApi,
  nodeId: NodeId,
): string | null {
  try {
    const sourceNode = query.node(nodeId).get()
    if (!sourceNode || !sourceNode.data.parent) return null
    const parentId = sourceNode.data.parent
    const parentNode = query.node(parentId).get()
    if (!parentNode || !parentNode.data.nodes) return null

    const siblingIndex = parentNode.data.nodes.indexOf(nodeId)
    if (siblingIndex === -1) return null

    const tree: NodeTree = query.node(nodeId).toNodeTree()
    const idMap = new Map<string, string>()

    Object.keys(tree.nodes).forEach((oldId) => {
      idMap.set(oldId, generateNodeId())
    })

    const clonedNodes: Record<string, Node> = {}
    Object.entries(tree.nodes).forEach(([oldId, oldNode]) => {
      const newId = idMap.get(oldId)!
      const newParent =
        oldId === tree.rootNodeId
          ? parentId
          : oldNode.data.parent
            ? idMap.get(oldNode.data.parent) || oldNode.data.parent
            : null

      const newChildNodes = (oldNode.data.nodes || []).map(
        (cid) => idMap.get(cid) || cid,
      )

      const newLinkedNodes: Record<string, string> = {}
      Object.entries(oldNode.data.linkedNodes || {}).forEach(([k, lid]) => {
        newLinkedNodes[k] = idMap.get(lid) || lid
      })

      clonedNodes[newId] = {
        ...oldNode,
        id: newId,
        dom: null,
        data: {
          ...oldNode.data,
          parent: newParent,
          props: JSON.parse(JSON.stringify(oldNode.data.props || {})),
          nodes: newChildNodes,
          linkedNodes: newLinkedNodes,
        },
        events: {
          selected: false,
          dragged: false,
          hovered: false,
        },
      }
    })

    const newRootId = idMap.get(tree.rootNodeId)!
    actions.addNodeTree(
      { rootNodeId: newRootId, nodes: clonedNodes },
      parentId,
      siblingIndex + 1,
    )
    actions.selectNode(newRootId)
    return newRootId
  } catch {
    return null
  }
}

export function moveNodeOrder(
  query: QueryApi,
  actions: ActionsApi,
  nodeId: NodeId,
  direction: 'up' | 'down',
): boolean {
  try {
    const node = query.node(nodeId).get()
    if (!node || !node.data.parent) return false
    const parentId = node.data.parent
    const parent = query.node(parentId).get()
    const siblings = parent?.data.nodes || []
    const idx = siblings.indexOf(nodeId)
    if (idx === -1) return false

    if (direction === 'up' && idx > 0) {
      actions.move(nodeId, parentId, idx - 1)
      return true
    }
    if (direction === 'down' && idx < siblings.length - 1) {
      // Craft.js move adjusts index internally when moving forward within the same parent.
      actions.move(nodeId, parentId, idx + 2)
      return true
    }
    return false
  } catch {
    return false
  }
}

export function exportStaticHtml(canvasEl: HTMLElement, title = 'Craft Studio Export') {
  const clone = canvasEl.cloneNode(true) as HTMLElement

  // Strip editor-only classes, placeholders, and contentEditable attributes.
  clone.querySelectorAll('.cs-empty-dropzone').forEach((el) => el.remove())
  clone.querySelectorAll('[contenteditable]').forEach((el) => {
    el.removeAttribute('contenteditable')
  })
  clone.querySelectorAll('.cs-node-hovered, .cs-node-selected, .cs-node-canvas-selected, .cs-editable-active').forEach((el) => {
    el.classList.remove(
      'cs-node-hovered',
      'cs-node-selected',
      'cs-node-canvas-selected',
      'cs-editable-active',
    )
  })

  // Convert relative image paths to absolute URLs so the standalone HTML keeps images loading.
  clone.querySelectorAll('img').forEach((img) => {
    const raw = img.getAttribute('src')
    if (raw && !raw.startsWith('data:') && !raw.startsWith('http')) {
      try {
        img.setAttribute('src', new URL(raw, window.location.href).href)
      } catch {
        // leave unchanged
      }
    }
  })

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif; color: #16181d; background: #ffffff; }
    img { max-width: 100%; display: block; }
    .cs-columns-grid { display: grid; width: 100%; }
    .cs-img-figure { margin: 0; width: 100%; display: flex; flex-direction: column; gap: 6px; }
    .cs-img-caption { font-size: 12px; color: #6b7280; }
    .cs-canvas-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-weight: 700; text-decoration: none; border: 1.5px solid transparent; }
    .cs-metric-card { display: flex; flex-direction: column; gap: 6px; }
    .cs-metric-value { font-size: 30px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.08; }
    .cs-metric-label { font-size: 13px; font-weight: 600; opacity: 0.72; }
    .cs-metric-trend { font-size: 11.5px; font-weight: 700; }
    @media (max-width: 720px) {
      .cs-columns-grid { grid-template-columns: 1fr !important; }
      .cs-flex-row { flex-direction: column !important; align-items: stretch !important; }
    }
  </style>
</head>
<body>
${clone.innerHTML}
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'craft-studio-page.html'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
