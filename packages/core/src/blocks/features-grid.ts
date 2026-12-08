// Features, grid: cards with an icon, a title and a line; a soft light follows the pointer
// across the grid, lighting each card's border as it passes.
import { store } from '../store'
import { onVisible } from './reveal'

export interface Feature { id: string; title: string; text: string; icon?: string }
type Options = { title: string; subtitle?: string; items: Feature[] }

export function createFeaturesGrid(options: Options) {
  let root: HTMLElement | undefined
  let stop = () => {}
  const items = (list: Feature[]) => (list ?? []).map((f, index) => ({ ...f, icon: f.icon ?? f.title[0], index }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', items: items(options.items), visible: false })
  const onMove = (e: PointerEvent) => {
    for (const card of root?.querySelectorAll<HTMLElement>('[data-slot="features-grid-card"]') ?? []) {
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
  }
  return {
    ...s,
    mount(el?: HTMLElement) {
      root = el
      el?.addEventListener('pointermove', onMove)
      stop = onVisible(el, () => s.set({ visible: true }))
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems: (v: Feature[]) => s.set({ items: items(v) }),
    destroy() {
      stop()
      root?.removeEventListener('pointermove', onMove)
    },
  }
}
