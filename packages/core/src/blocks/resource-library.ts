// Guides, videos and templates under tabs with a sliding indicator; switching tabs lets the cards
// go and the new ones rise in.
import { define } from '../define'

export type ResourceKind = 'Guide' | 'Video' | 'Template' | 'Webinar'
export interface Resource { id: string; title: string; text: string; kind: ResourceKind; minutes?: number; hue?: number; /** Cover art. */ image?: string }
type Options = { heading: string; subheading?: string; resources: Resource[]; onOpen?: (e: { id: string }) => void }
const KINDS: ResourceKind[] = ['Guide', 'Video', 'Template', 'Webinar']

export function createResourceLibrary(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'resources'],
    defaults: { subheading: '' },
    local: { tab: '' },
    reveal: 0.15,
    view: (p, l) => {
      const all = p.resources ?? []
      const kinds = KINDS.filter((k) => all.some((r) => r.kind === k))
      const tabs = [{ id: '', label: 'All' }, ...kinds.map((k) => ({ id: k, label: `${k}s` }))].map((t, i) => ({ ...t, i, on: t.id === l.tab }))
      const at = tabs.findIndex((t) => t.on)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', tabs, at, count: tabs.length, tabPick: l.tab ?? '',
        cards: all.filter((r) => !l.tab || r.kind === l.tab).map((r, i) => ({ ...r, key: `${l.tab}:${r.id}`, i, hue: r.hue ?? (i * 63 + 200) % 360, kindId: r.kind.toLowerCase(),
          meta: r.minutes ? `${r.minutes} min ${r.kind === 'Video' || r.kind === 'Webinar' ? 'watch' : 'read'}` : 'Free download' })),
      }
    },
    actions: (ctx) => ({
      tab(id: string) {
        ctx.update({ tab: id })
      },
      open(id: string) {
        ctx.emit('open', { id })
      },
    }),
  })
}
