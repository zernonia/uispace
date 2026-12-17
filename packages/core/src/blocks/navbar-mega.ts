// A navigation bar whose menus open one shared panel: moving between menus slides the panel's
// content and resizes it rather than closing and reopening. The menu is a UI SDK NavigationMenu
// (hover and press, focus, Escape, the viewport); this keeps which one is open, follows links in
// place, and runs the narrow-screen menu, a disclosure.
import { define } from '../define'

export interface MegaLink { id: string; title: string; text: string; hue?: number }
export interface MegaMenu { id: string; label: string; items: MegaLink[] }
type Options = { brand: string; menus: MegaMenu[]; links?: string[]; cta?: string; onNavigate?: (e: { id: string }) => void }

export function createNavbarMega(options: Options) {
  return define(options, {
    props: ['brand', 'menus', 'links', 'cta'],
    defaults: { links: [], cta: 'Get started' },
    local: { open: '', mobile: false },
    view: (p, l) => {
      const menus = p.menus ?? []
      return {
        brand: p.brand ?? '', mark: (p.brand ?? 'U').slice(0, 1), cta: p.cta ?? '', mobile: l.mobile,
        open: menus.some((m) => m.id === l.open), openId: menus.some((m) => m.id === l.open) ? l.open : null,
        menus: menus.map((m, i) => ({ ...m, i, on: m.id === l.open, items: m.items.map((x, j) => ({ ...x, j, hue: x.hue ?? (j * 60 + 220) % 360 })) })),
        links: (p.links ?? []).map((t) => ({ id: t.toLowerCase().replace(/\W+/g, '-'), t })),
      }
    },
    actions: (ctx) => ({
      /** The menu's valueChange: the open menu's id, or null. */
      setOpen(id: string | null) {
        ctx.update({ open: id ?? '' })
      },
      show(id: string) {
        ctx.update({ open: id })
      },
      toggle(id: string) {
        ctx.update({ open: ctx.local().open === id ? '' : id })
      },
      menu() {
        ctx.update({ mobile: !ctx.local().mobile, open: '' })
      },
      navigate(id: string) {
        ctx.update({ open: '', mobile: false })
        ctx.emit('navigate', { id })
      },
    }),
    mount(el, ctx, actions) {
      // Links are real links (NavigationMenuLink); a press follows one in place.
      const click = (e: MouseEvent) => {
        const link = (e.target as Element).closest<HTMLElement>('[data-part="navbar-mega-item"], [data-part="navbar-mega-link"]')
        if (!link?.dataset.id || e.metaKey || e.ctrlKey || e.shiftKey) return
        e.preventDefault()
        actions.navigate(link.dataset.id)
      }
      // Escape shuts the narrow-screen menu and gives focus back to its button.
      const key = (e: KeyboardEvent) => {
        if (e.key !== 'Escape' || !ctx.local().mobile) return
        ctx.update({ mobile: false })
        el?.querySelector<HTMLElement>('[data-slot="navbar-mega-burger"]')?.focus()
      }
      el?.addEventListener('click', click)
      el?.addEventListener('keydown', key)
      return () => { el?.removeEventListener('click', click); el?.removeEventListener('keydown', key) }
    },
  })
}
