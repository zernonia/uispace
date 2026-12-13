// Navbar: brand, links and a call to action. A soft pill follows the pointer across the
// links; on narrow screens a menu button (whose bars turn into a cross) opens the links.
import { animate } from 'animejs'
import { store } from '../store'
import { timing } from '../motion'

export interface NavLink { id: string; label: string }
type Options = { brand: string; links: NavLink[]; cta?: string; value?: string; onNavigate?: (e: { id: string }) => void }
const SPRING = /* @__PURE__ */ timing({ type: 'spring', stiffness: 400, damping: 32 })

export function createNavbar(options: Options) {
  let opts = options
  let root: HTMLElement | undefined
  let shown = false
  const links = (value?: string) => (opts.links ?? []).map((l) => ({ ...l, active: l.id === value }))
  const s = store({ brand: options.brand ?? '', links: links(options.value), cta: options.cta ?? 'Sign up', open: false, value: options.value ?? '' })
  const pill = () => root?.querySelector<HTMLElement>('[data-slot="navbar-hover"]')
  const onOver = (e: PointerEvent) => {
    const link = (e.target as Element).closest<HTMLElement>('[data-slot="navbar-link"]')
    const p = pill()
    if (!link || !p || !root?.querySelector('[data-slot="navbar-links"]')?.contains(link)) return
    const to = { translateX: link.offsetLeft, width: link.offsetWidth, opacity: 1 }
    if (!shown || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Object.assign(p.style, { transform: `translateX(${to.translateX}px)`, width: `${to.width}px`, opacity: '1' })
      shown = true
    } else animate(p, { ...to, ...SPRING })
  }
  const onOut = (e: PointerEvent) => {
    const list = root?.querySelector('[data-slot="navbar-links"]')
    if (list && !list.contains(e.relatedTarget as Node)) {
      shown = false
      const p = pill()
      if (p) p.style.opacity = '0'
    }
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointerover', onOver)
      el?.addEventListener('pointerout', onOut)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setBrand: (v: string) => s.set({ brand: v ?? '' }),
    setLinks(v: NavLink[]) {
      opts = { ...opts, links: v ?? [] }
      s.set({ links: links(s.getState().value) })
    },
    setCta: (v: string | undefined) => s.set({ cta: v ?? 'Sign up' }),
    setValue(v: string | undefined) {
      s.set({ value: v ?? '', links: links(v) })
    },
    go(id: string) {
      s.set({ value: id, links: links(id), open: false })
      opts.onNavigate?.({ id })
    },
    toggleMenu() {
      s.set({ open: !s.getState().open })
    },
    destroy() {
      root?.removeEventListener('pointerover', onOver)
      root?.removeEventListener('pointerout', onOut)
    },
  }
}
