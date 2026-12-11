// Blog posts in a grid with category chips: choosing a category lets the other posts go and
// the rest settle in, each card lifting under the pointer.
import { store } from '../store'
import { onVisible } from './reveal'

export interface Post { id: string; title: string; excerpt: string; category: string; date: string; minutes: number; author: string; hue?: number; /** A cover photo. */ image?: string }
type Options = { title: string; subtitle?: string; posts: Post[]; all?: string; onOpen?: (e: { id: string }) => void }

export function createBlogGrid(options: Options) {
  let opts = options
  let posts = options.posts ?? []
  let category = ''
  let stop = () => {}
  const date = (d: string) => {
    const t = Date.parse(d)
    return Number.isNaN(t) ? d : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(t)
  }
  const view = () => {
    const cats = [...new Set(posts.map((p) => p.category))]
    return {
      chips: [{ id: '', label: opts.all ?? 'All', on: category === '' }, ...cats.map((c) => ({ id: c, label: c, on: c === category }))],
      cards: posts.filter((p) => !category || p.category === category).map((p, index) => ({ ...p, index, when: date(p.date), read: `${p.minutes} min read`, hue: `${p.hue ?? (index * 67 + 250) % 360}` })),
    }
  }
  const s = store({ title: options.title ?? '', subtitle: options.subtitle ?? '', ...view(), visible: false })
  return {
    ...s,
    mount(el?: HTMLElement) {
      stop = onVisible(el, () => s.set({ visible: true }), 0.15)
    },
    setOptions(next: Partial<Options>) {
      opts = { ...opts, ...next }
    },
    setTitle: (v: string) => s.set({ title: v ?? '' }),
    setSubtitle: (v: string | undefined) => s.set({ subtitle: v ?? '' }),
    setPosts(v: Post[]) {
      posts = v ?? []
      if (category && !posts.some((p) => p.category === category)) category = ''
      s.set(view())
    },
    setAll(v: string | undefined) {
      opts = { ...opts, all: v }
      s.set(view())
    },
    filter(c: string) {
      category = c
      s.set(view())
    },
    open(id: string) {
      opts.onOpen?.({ id })
    },
    destroy() {
      stop()
    },
  }
}
