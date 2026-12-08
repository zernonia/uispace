// Features, bento: a grid of tiles in different sizes that rise in one after another as the
// section comes into view.
import { store } from '../store'
import { onVisible } from './reveal'

export interface BentoTile { id: string; title: string; text: string; size?: 'wide' | 'tall' | 'normal'; stat?: string }
type Options = { title: string; subtitle?: string; items: BentoTile[] }

export function createFeaturesBento(options: Options) {
  let stop = () => {}
  const items = (list: BentoTile[]) => (list ?? []).map((t, index) => ({ ...t, size: t.size ?? 'normal', stat: t.stat ?? '', index }))
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', items: items(options.items), visible: false })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => s.set({ visible: true }))
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setItems: (v: BentoTile[]) => s.set({ items: items(v) }),
    destroy() {
      stop()
    },
  }
}
