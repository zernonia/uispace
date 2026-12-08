// Sources: the links an AI answer drew on, folded into "Used 4 sources" with a stack of site
// badges; open it and the sources slide in one after another.
import { store } from '../store'

export interface Source { title: string; url: string }
export interface SourceRow { id: string; title: string; url: string; host: string; initial: string; index: number; hue: number }

const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
const hue = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7)

export function createSources(options: { items: Source[]; open?: boolean }) {
  const rows = (items: Source[]) => (items ?? []).map((i, index) => ({ id: i.url, title: i.title, url: i.url, host: host(i.url), initial: host(i.url)[0]?.toUpperCase() ?? '?', index, hue: hue(host(i.url)) }))
  const label = (n: number) => `Used ${n} source${n === 1 ? '' : 's'}`
  const s = store({ rows: rows(options.items) as SourceRow[], open: !!options.open, label: label(options.items?.length ?? 0) })
  return {
    ...s,
    mount(_root?: HTMLElement) {},
    setItems(next: Source[]) {
      s.set({ rows: rows(next), label: label(next?.length ?? 0) })
    },
    setOpen(next: boolean | undefined) {
      s.set({ open: !!next })
    },
    toggle() {
      s.set({ open: !s.getState().open })
    },
    destroy() {},
  }
}
