// An activity feed: it loads, then shows who did what and when, each with reactions; Load more
// fetches another page.
import { define } from '../define'
import type { Reaction } from '../components/reaction-bar'
export type { Reaction }

export interface FeedItem { id: string; who: string; avatar?: string; action: string; target: string; at: string; reactions?: Reaction[] }
type Options = { heading?: string; subheading?: string; items: FeedItem[]; pageSize?: number; delay?: number; onMore?: (e: { shown: number }) => void }

export function createActivityFeed(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'items', 'pageSize', 'delay'],
    defaults: { pageSize: 3, delay: 900 },
    local: { shown: 0, loading: true },
    reveal: 0.15,
    view: (p, l) => {
      const items = p.items ?? []
      const shown = items.slice(0, l.shown)
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        loading: l.loading,
        list: shown.map((x) => ({ ...x, avatar: x.avatar ?? '', initials: x.who.split(/\s+/).map((w) => w[0]).join('').slice(0, 2), reactions: x.reactions ?? [] })),
        more: l.shown < items.length,
        moreLabel: l.loading && l.shown ? 'Loading…' : 'Load more',
        end: !l.loading && l.shown >= items.length && items.length > 0,
      }
    },
    actions: (ctx) => {
      const load = () => {
        ctx.update({ loading: true })
        clearTimeout(timer)
        const quick = matchMedia('(prefers-reduced-motion: reduce)').matches
        timer = setTimeout(() => {
          const shown = Math.min((ctx.props().items ?? []).length, ctx.local().shown + (ctx.props().pageSize ?? 3))
          ctx.update({ loading: false, shown })
          ctx.emit('more', { shown })
        }, quick ? 50 : ctx.props().delay ?? 900)
      }
      return { more: () => { if (!ctx.local().loading) load() }, load }
    },
    mount(_el, _ctx, actions) {
      actions.load()
      return () => clearTimeout(timer)
    },
  })
}
