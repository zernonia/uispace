// A site preview: browser tabs over a page; picking a tab shows that page and its URL.
import { define } from '../define'
import type { BrowserTab } from '../components/browser-tabs'
export type { BrowserTab }

export interface PreviewPage extends BrowserTab { image?: string; text?: string }
type Options = { heading?: string; subheading?: string; pages: PreviewPage[]; onOpen?: (e: { id: string }) => void }

export function createSitePreview(options: Options) {
  let memo = { key: null as unknown, tabs: [] as BrowserTab[] }
  return define(options, {
    props: ['heading', 'subheading', 'pages'],
    local: { id: '' },
    reveal: 0.15,
    view: (p, l) => {
      const pages = p.pages ?? []
      if (memo.key !== pages) memo = { key: pages, tabs: pages.map(({ id, title, url, hue }) => ({ id, title, url, hue })) }
      const cur = pages.find((x) => x.id === l.id) ?? pages[0]
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', tabs: memo.tabs, url: cur?.url ?? '', title: cur?.title ?? '', image: cur?.image ?? '', text: cur?.text ?? '', hue: cur?.hue ?? 250 }
    },
    actions: (ctx) => ({
      open(id: string) { if (id !== ctx.local().id) { ctx.update({ id }); ctx.emit('open', { id }) } },
    }),
  })
}
