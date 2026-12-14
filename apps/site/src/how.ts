// "How it works" figures (tools/anatomy → public/how/<slug>.html): each runs on its own page
// in an iframe. This picks the light or dark page, passes theme changes (the accent, from the
// theme panel) on, and sizes the frame to the height the page reports.
const frames = new Set<HTMLIFrameElement>()
let watching = false

const pageFor = (slug: string) => `/how/${slug}${document.documentElement.dataset.theme === 'dark' ? '' : '-light'}.html`

export function setupHow(root: HTMLElement) {
  for (const f of root.querySelectorAll<HTMLIFrameElement>('iframe[data-how]')) {
    frames.add(f)
    const src = pageFor(f.dataset.how!)
    if (!f.getAttribute('src')?.endsWith(src)) f.src = src
  }
  if (watching) return
  watching = true
  addEventListener('message', (e) => {
    const d = e.data as { how?: string; h?: number }
    if (!d?.how || !d.h) return
    for (const f of frames) if (f.contentWindow === e.source) { f.style.aspectRatio = ''; f.style.height = `${Math.ceil(d.h)}px` }
  })
  // Theme or accent changed (light/dark, the framework's accent, the theme panel's
  // stylesheet): a new page for light ↔ dark, a nudge for anything else.
  let queued = 0
  const sync = () => {
    queued = 0
    for (const f of [...frames]) {
      if (!f.isConnected) { frames.delete(f); continue }
      const src = pageFor(f.dataset.how!)
      if (!f.getAttribute('src')?.endsWith(src)) f.src = src
      else f.contentWindow?.postMessage('us-theme', location.origin)
    }
  }
  const watch = new MutationObserver(() => { queued ||= requestAnimationFrame(sync) })
  watch.observe(document.documentElement, { attributes: true })
  watch.observe(document.head, { childList: true, subtree: true, characterData: true })
}
