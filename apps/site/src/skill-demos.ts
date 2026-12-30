// The live parts of the Port and CSS skills' pages (docs-skills.ts).
import { MOUNTS, type Mounted } from '../../playground/src/port/mounts'

const picked = (el: Element | null, on: (value: string) => void) => el?.addEventListener('valuechange', (e) => on((e as CustomEvent<{ value: string }>).detail.value))

/** Six steppers, each run by its own framework. On the first try, two of them lose their buttons. */
export function mountPort(root: HTMLElement): () => void {
  let up: Mounted[] = []
  let turn = 0
  const clear = () => { up.forEach((m) => m.remove()); up = [] }
  const show = async (which: string) => {
    const mine = ++turn
    root.dataset.try = which
    clear()
    await Promise.all([...root.querySelectorAll<HTMLElement>('[data-fw-cell]')].map(async (cell) => {
      const fw = cell.dataset.fwCell!
      const { mount } = await (which === 'first' && MOUNTS[`${fw}-first`] || MOUNTS[fw])()
      if (mine !== turn) return
      const made = await mount(cell.querySelector<HTMLElement>('[data-live]')!, { label: `Guests, ${fw}`, defaultValue: 3, buttons: undefined })
      if (mine === turn) up.push(made); else made.remove()
    }))
  }
  picked(root.querySelector('ui-segmented-control'), (v) => void show(v))
  // Six frameworks are fetched when the box comes near, not with the page.
  const near = new IntersectionObserver((seen) => { if (seen.some((s) => s.isIntersecting)) { near.disconnect(); void show(root.dataset.try!) } }, { rootMargin: '300px' })
  near.observe(root)
  return () => { turn++; near.disconnect(); clear() }
}

/** The card in its frame: press a part of it, or pick one, to read what the browser says about it. */
export function mountWhy(root: HTMLElement) {
  const frame = root.querySelector('iframe')!
  const [pages, parts] = [...root.querySelectorAll<HTMLElement & { value: string | null }>('ui-segmented-control')]
  const PARTS = ['#buy', '#save', 'a', 'h1', 'main > p', 'main']
  const show = () => {
    const { page, part } = root.dataset
    for (const el of root.querySelectorAll<HTMLElement>('[data-said]')) el.hidden = el.dataset.said !== `${page}-${part}`
    for (const el of root.querySelectorAll<HTMLElement>('[data-page-note]')) el.hidden = el.dataset.pageNote !== page
    const doc = frame.contentDocument
    doc?.querySelectorAll<HTMLElement>('[data-asked]').forEach((el) => { delete el.dataset.asked; el.style.outline = '' })
    const el = doc?.querySelector<HTMLElement>(PARTS[Number(part)])
    if (el) { el.dataset.asked = ''; el.style.outline = '2px dashed #6d5dfc'; el.style.outlineOffset = '3px' }
  }
  const wire = () => {
    const doc = frame.contentDocument
    if (!doc?.querySelector('#buy')) return
    doc.onclick = (e) => {
      e.preventDefault()
      const i = PARTS.findIndex((s) => (e.target as Element).closest(s))
      if (i < 0) return
      root.dataset.part = String(i)
      parts.value = String(i)
      show()
    }
    show()
  }
  picked(parts, (v) => { root.dataset.part = v; show() })
  picked(pages, (v) => {
    root.dataset.page = v
    show()
    // Not a step in the browser's history: Back leaves the page, not the version.
    frame.contentWindow?.location.replace(`/css-skill/${v}.html`)
  })
  frame.addEventListener('load', wire)
  wire()
}
