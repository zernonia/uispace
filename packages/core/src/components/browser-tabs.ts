// A browser's tab strip: tabs squeeze in and out as they open and close, the active one joins
// the toolbar below, and the address follows it.
import { define } from '../define'

export interface BrowserTab { id: string; title: string; url: string; hue?: number }
type Options = { tabs: BrowserTab[]; onSelect?: (e: { id: string }) => void }
let n = 0
const NEW = [{ title: 'New tab', url: 'about:newtab' }, { title: 'uispace · Blocks', url: 'uispace.dev/blocks' }, { title: 'anime.js', url: 'animejs.com' }]

export function createBrowserTabs(options: Options) {
  return define(options, {
    props: ['tabs'],
    local: { tabs: null as BrowserTab[] | null, active: '' },
    view: (p, l) => {
      const tabs = l.tabs ?? p.tabs ?? []
      const active = tabs.some((t) => t.id === l.active) ? l.active : tabs[0]?.id ?? ''
      const cur = tabs.find((t) => t.id === active)
      return {
        tabs: tabs.map((t, i) => ({ ...t, i, hue: `${t.hue ?? (i * 83 + 200) % 360}`, initial: t.title[0] ?? '·', on: t.id === active })),
        url: cur?.url ?? '', title: cur?.title ?? '', empty: tabs.length === 0,
      }
    },
    actions: (ctx) => {
      const list = () => ctx.local().tabs ?? ctx.props().tabs ?? []
      return {
        select(id: string) { ctx.update({ active: id }); ctx.emit('select', { id }) },
        close(id: string) {
          const tabs = list(), at = tabs.findIndex((t) => t.id === id)
          const next = tabs.filter((t) => t.id !== id)
          const active = ctx.local().active === id || (!ctx.local().active && at === 0) ? next[Math.max(0, at - 1)]?.id ?? '' : ctx.local().active
          ctx.update({ tabs: next, active })
        },
        /** Moves focus to the next or previous tab (the strip's arrow keys). */
        focusTab(el: HTMLElement | undefined, step: number) {
          const all = [...(el?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])]
          const at = all.indexOf(document.activeElement as HTMLElement)
          all[(at + step + all.length) % all.length]?.focus()
        },
        open() {
          const t = NEW[n % NEW.length]
          const tab = { id: `new${++n}`, title: t.title, url: t.url }
          ctx.update({ tabs: [...list(), tab], active: tab.id })
        },
      }
    },
    // Keyboard: arrows move between tabs, Delete closes the focused one (its × is for the mouse).
    mount: (el, ctx, actions) => {
      const key = (e: KeyboardEvent) => {
        const tab = (e.target as HTMLElement).closest<HTMLElement>('[role="tab"]')
        const id = tab?.closest<HTMLElement>('[data-slot="browser-tabs-tab"]')?.dataset.id
        if (!tab || !id) return
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') actions.focusTab(el, e.key === 'ArrowRight' ? 1 : -1)
        else if (e.key === 'Delete' || e.key === 'Backspace') {
          actions.close(id)
          requestAnimationFrame(() => el?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus())
        } else return
        e.preventDefault()
      }
      el?.addEventListener('keydown', key)
      return () => el?.removeEventListener('keydown', key)
    },
  })
}
