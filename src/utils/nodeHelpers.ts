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
          custom: JSON.parse(JSON.stringify(oldNode.data.custom || {})),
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

  // Strip editor-only classes, placeholders, debug overlays, and contentEditable attributes.
  clone.querySelectorAll('.cs-empty-dropzone, .cs-shape-btn-mask-overlay').forEach((el) => el.remove())
  clone.querySelectorAll('[contenteditable]').forEach((el) => {
    el.removeAttribute('contenteditable')
  })
  clone.querySelectorAll(
    '.cs-node-hovered, .cs-node-selected, .cs-node-canvas-selected, .cs-shape-node-hovered, .cs-shape-node-selected, .cs-editable-active',
  ).forEach((el) => {
    el.classList.remove(
      'cs-node-hovered',
      'cs-node-selected',
      'cs-node-canvas-selected',
      'cs-shape-node-hovered',
      'cs-shape-node-selected',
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

  // Mark scroll-trigger elements to wait until intersecting
  clone.querySelectorAll('[data-cs-scroll="true"]').forEach((el) => {
    el.classList.add('cs-scroll-wait')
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
    :root { --cs-anim-dur: 0.65s; --cs-anim-delay: 0s; --cs-anim-ease: cubic-bezier(0.34, 1.56, 0.64, 1); --cs-rotate: 0deg; }
    @keyframes cs-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes cs-fade-up { from { opacity: 0; transform: translate3d(0,28px,0) rotate(var(--cs-rotate,0deg)); } to { opacity: 1; transform: translate3d(0,0,0) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-fade-down { from { opacity: 0; transform: translate3d(0,-28px,0) rotate(var(--cs-rotate,0deg)); } to { opacity: 1; transform: translate3d(0,0,0) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-slide-left { from { opacity: 0; transform: translate3d(-34px,0,0) rotate(var(--cs-rotate,0deg)); } to { opacity: 1; transform: translate3d(0,0,0) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-slide-right { from { opacity: 0; transform: translate3d(34px,0,0) rotate(var(--cs-rotate,0deg)); } to { opacity: 1; transform: translate3d(0,0,0) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-zoom-in { from { opacity: 0; transform: scale(0.84) rotate(var(--cs-rotate,0deg)); } to { opacity: 1; transform: scale(1) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-flip-up { from { opacity: 0; transform: perspective(700px) rotateX(18deg) translateY(20px); } to { opacity: 1; transform: perspective(700px) rotateX(0deg) translateY(0); } }
    @keyframes cs-ambient-float { 0%,100% { transform: translateY(0) rotate(var(--cs-rotate,0deg)); } 50% { transform: translateY(-7px) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-ambient-breathe { 0%,100% { transform: scale(1) rotate(var(--cs-rotate,0deg)); } 50% { transform: scale(1.028) rotate(var(--cs-rotate,0deg)); } }
    @keyframes cs-ambient-wiggle { 0%,100% { transform: rotate(calc(var(--cs-rotate,0deg) - 2deg)); } 50% { transform: rotate(calc(var(--cs-rotate,0deg) + 2deg)); } }
    @keyframes cs-marquee-scroll { from { transform: translateX(0%); } to { transform: translateX(-50%); } }
    .cs-scroll-wait { opacity: 0; }
    [data-cs-anim='fade']:not(.cs-scroll-wait) { animation: cs-fade var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-anim='fade-up']:not(.cs-scroll-wait) { animation: cs-fade-up var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-anim='fade-down']:not(.cs-scroll-wait) { animation: cs-fade-down var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-anim='slide-left']:not(.cs-scroll-wait) { animation: cs-slide-left var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-anim='slide-right']:not(.cs-scroll-wait) { animation: cs-slide-right var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-anim='zoom-in']:not(.cs-scroll-wait) { animation: cs-zoom-in var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-anim='flip-up']:not(.cs-scroll-wait) { animation: cs-flip-up var(--cs-anim-dur) var(--cs-anim-ease) var(--cs-anim-delay) both; }
    [data-cs-ambient='float'] { animation: cs-ambient-float 3.8s ease-in-out infinite; }
    [data-cs-ambient='breathe'] { animation: cs-ambient-breathe 3.6s ease-in-out infinite; }
    [data-cs-ambient='wiggle'] { animation: cs-ambient-wiggle 2.8s ease-in-out infinite; }
    [data-cs-hover='lift'],[data-cs-hover='scale'],[data-cs-hover='tilt'],[data-cs-hover='bounce'],[data-cs-hover='shine'] { transition: transform 260ms cubic-bezier(0.34,1.56,0.64,1), filter 260ms ease; }
    [data-cs-hover='lift']:hover { transform: translateY(-6px) rotate(var(--cs-rotate,0deg)); }
    [data-cs-hover='scale']:hover { transform: scale(1.045) rotate(var(--cs-rotate,0deg)); }
    [data-cs-hover='tilt']:hover { transform: rotate(calc(var(--cs-rotate,0deg) + 2.5deg)) scale(1.02); }
    [data-cs-hover='bounce']:hover { transform: translateY(-4px) scale(1.03,0.98) rotate(var(--cs-rotate,0deg)); }
    [data-cs-shape='pill'] { border-radius: 9999px !important; overflow: hidden; }
    [data-cs-shape='blob-a'] { border-radius: 62% 38% 54% 46% / 44% 58% 42% 56% !important; overflow: hidden; }
    [data-cs-shape='blob-b'] { border-radius: 42% 58% 36% 64% / 56% 38% 62% 44% !important; overflow: hidden; }
    [data-cs-shape='arch'] { border-radius: 999px 999px 24px 24px !important; overflow: hidden; }
    [data-cs-shape='pebble'] { border-radius: 38% 62% 48% 52% / 52% 44% 56% 48% !important; overflow: hidden; }
    [data-cs-shape='hex'] { clip-path: polygon(10% 0%,90% 0%,100% 50%,90% 100%,10% 100%,0% 50%); }
    [data-cs-shape='octagon'] { clip-path: polygon(12% 0%,88% 0%,100% 18%,100% 82%,88% 100%,12% 100%,0% 82%,0% 18%); }
    [data-cs-shape='diamond'] { clip-path: polygon(50% 0%,100% 50%,50% 100%,0% 50%); }
    [data-cs-shape='slant'] { clip-path: polygon(8% 0%,100% 0%,92% 100%,0% 100%); }
    [data-cs-shape='ticket'] { clip-path: polygon(0% 0%,100% 0%,100% 38%,95% 44%,95% 56%,100% 62%,100% 100%,0% 100%,0% 62%,5% 56%,5% 44%,0% 38%); }
    [data-cs-shape='star'] { clip-path: polygon(50% 0%,61% 22%,85% 15%,79% 38%,99% 53%,78% 65%,83% 89%,59% 81%,48% 100%,36% 80%,13% 88%,19% 63%,0% 48%,22% 37%,17% 14%,40% 21%); }
    .cs-marquee-wrap { width: 100%; overflow: hidden; display: flex; align-items: center; }
    .cs-marquee-track { display: flex; align-items: center; width: max-content; animation: cs-marquee-scroll var(--cs-marquee-dur,18s) linear infinite; }
    .cs-marquee-track--reverse { animation-direction: reverse; }
    .cs-marquee-wrap[data-pause='true']:hover .cs-marquee-track { animation-play-state: paused; }
    .cs-marquee-item { display: inline-flex; align-items: center; gap: 20px; padding-right: 28px; white-space: nowrap; font-weight: 800; }
    .cs-marquee-sep { opacity: 0.45; font-size: 0.75em; }
    .cs-shape-btn-wrap { display: flex; width: 100%; padding: 6px 0; }
    .cs-shape-btn-stage { position: relative; display: inline-flex; align-items: center; justify-content: center; transition: transform 240ms cubic-bezier(0.34,1.56,0.64,1), filter 240ms ease; }
    .cs-shape-btn-stage--hit { transform: scale(1.06); filter: drop-shadow(0 12px 24px rgba(22,24,29,0.22)); }
    .cs-shape-btn-svg { display: block; overflow: visible; pointer-events: none; }
    .cs-shape-btn-svg path { pointer-events: visiblePainted; cursor: pointer; }
    .cs-shape-btn-label-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; font-weight: 800; text-align: center; padding: 0 18%; }
    @media (max-width: 720px) {
      .cs-columns-grid { grid-template-columns: 1fr !important; }
      .cs-flex-row { flex-direction: column !important; align-items: stretch !important; }
    }
  </style>
</head>
<body>
${clone.innerHTML}
<script>
(function(){
  var scrollNodes = document.querySelectorAll('.cs-scroll-wait');
  if ('IntersectionObserver' in window && scrollNodes.length) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.remove('cs-scroll-wait'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    scrollNodes.forEach(function(n){ io.observe(n); });
  } else {
    scrollNodes.forEach(function(n){ n.classList.remove('cs-scroll-wait'); });
  }
  document.querySelectorAll('[data-cs-alpha-btn="true"]').forEach(function(stage){
    var img = stage.querySelector('img');
    if (!img) return;
    var threshold = Number(stage.getAttribute('data-hit-threshold') || '24');
    var cache = null;
    function build(){
      try {
        var c = document.createElement('canvas');
        var w = Math.min(256, img.naturalWidth || 240);
        var h = Math.round(w * ((img.naturalHeight || 240) / (img.naturalWidth || 240)));
        c.width = w; c.height = h;
        var ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        cache = { w: w, h: h, data: ctx.getImageData(0, 0, w, h).data };
      } catch (e) {}
    }
    if (img.complete) build(); else img.addEventListener('load', build);
    function isHit(ev){
      if (!cache) return true;
      var r = img.getBoundingClientRect();
      var x = Math.min(cache.w - 1, Math.max(0, Math.floor((ev.clientX - r.left) / r.width * cache.w)));
      var y = Math.min(cache.h - 1, Math.max(0, Math.floor((ev.clientY - r.top) / r.height * cache.h)));
      return cache.data[(y * cache.w + x) * 4 + 3] >= threshold;
    }
    stage.addEventListener('mousemove', function(ev){
      var hit = isHit(ev);
      stage.style.cursor = hit ? 'pointer' : 'default';
      stage.classList.toggle('cs-shape-btn-stage--hit', hit);
    });
    stage.addEventListener('mouseleave', function(){ stage.classList.remove('cs-shape-btn-stage--hit'); });
    stage.addEventListener('click', function(ev){
      if (!isHit(ev)) { ev.preventDefault(); return; }
      var href = stage.getAttribute('data-href');
      var msg = stage.getAttribute('data-click-message');
      if (href && href !== '#') window.open(href, '_blank', 'noopener,noreferrer');
      else if (msg) alert(msg);
    });
  });
})();
</script>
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
