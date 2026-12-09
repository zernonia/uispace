// A navigation bar whose menus open one shared panel: moving between menus slides the panel's
// content and resizes it rather than closing and reopening. On narrow screens it folds into a
// menu button.
import { define } from '../define'

export interface MegaLink { id: string; title: string; text: string; hue?: number }
export interface MegaMenu { id: string; label: string; items: MegaLink[] }
type Options = { brand: string; menus: MegaMenu[]; links?: string[]; cta?: string; onNavigate?: (e: { id: string }) => void }

export function createNavbarMega(options: Options) {
  let close: ReturnType<typeof setTimeout> | undefined
  // When a hover opened the menu; a click straight after it keeps it open rather than closing it.
  let hovered = 0
  return define(options, {
    props: ['brand', 'menus', 'links', 'cta'],
    defaults: { links: [], cta: 'Get started' },
    local: { open: '', last: 0, dir: 0, mobile: false },
    view: (p, l) => {
      const menus = p.menus ?? []
      const at = menus.findIndex((m) => m.id === l.open)
      return {
        brand: p.brand ?? '', mark: (p.brand ?? 'U').slice(0, 1), cta: p.cta ?? '', open: at >= 0, mobile: l.mobile, dir: String(l.dir),
        menus: menus.map((m, i) => ({ ...m, i, on: m.id === l.open, controls: `mega-${m.id}` })),
        panel: at >= 0 ? [{ id: menus[at].id, label: menus[at].label, items: menus[at].items.map((x, j) => ({ ...x, j, hue: x.hue ?? (j * 60 + 220) % 360 })) }] : [],
        links: (p.links ?? []).map((t) => ({ id: t, t })),
      }
    },
    actions: (ctx) => {
      const show = (id: string) => {
        clearTimeout(close)
        const menus = ctx.props().menus ?? []
        const next = menus.findIndex((m) => m.id === id)
        const prev = menus.findIndex((m) => m.id === ctx.local().open)
        if (ctx.local().open !== id) hovered = Date.now()
        ctx.update({ open: id, dir: prev < 0 ? 0 : Math.sign(next - prev) })
      }
      return {
      show,
      toggle(id: string) {
        if (ctx.local().open !== id) show(id)
        else if (Date.now() - hovered > 400) ctx.update({ open: '' })
      },
      leave() {
        clearTimeout(close)
        close = setTimeout(() => ctx.update({ open: '' }), 160)
      },
      stay() {
        clearTimeout(close)
      },
      menu() {
        ctx.update({ mobile: !ctx.local().mobile, open: '' })
      },
      navigate(id: string) {
        ctx.update({ open: '', mobile: false })
        ctx.emit('navigate', { id })
      },
      }
    },
    mount(el, ctx) {
      const key = (e: KeyboardEvent) => { if (e.key === 'Escape' && ctx.local().open) ctx.update({ open: '' }) }
      el?.addEventListener('keydown', key)
      return () => { clearTimeout(close); el?.removeEventListener('keydown', key) }
    },
  })
}
