// A log viewer: lines stream in at the bottom and the view follows them until you scroll up;
// filter by level and search, with the matches marked.
import { define } from '../define'

export interface LogLine { id: string; time: string; level: 'info' | 'warn' | 'error' | 'debug'; text: string }
type Options = { lines: LogLine[]; heading?: string }
const LEVELS = ['all', 'info', 'warn', 'error'] as const

export function createLogViewer(options: Options) {
  return define(options, {
    props: ['lines', 'heading'],
    defaults: { heading: 'Logs' },
    local: { level: 'all' as (typeof LEVELS)[number], q: '', follow: true },
    view: (p, l) => {
      const q = l.q.trim().toLowerCase()
      const all = p.lines ?? []
      const lines = all
        .filter((x) => l.level === 'all' || x.level === l.level)
        .filter((x) => !q || x.text.toLowerCase().includes(q))
        .map((x) => {
          const at = q ? x.text.toLowerCase().indexOf(q) : -1
          return { ...x, before: at < 0 ? x.text : x.text.slice(0, at), hit: at < 0 ? '' : x.text.slice(at, at + q.length), after: at < 0 ? '' : x.text.slice(at + q.length) }
        })
      return {
        heading: p.heading ?? 'Logs', lines, follow: l.follow, paused: !l.follow,
        levels: LEVELS.map((v) => ({ id: v, label: v === 'all' ? `All ${all.length}` : `${v[0].toUpperCase()}${v.slice(1)} ${all.filter((x) => x.level === v).length}`, on: l.level === v })),
        none: lines.length === 0,
      }
    },
    actions: ({ update }) => ({
      filter(level: (typeof LEVELS)[number]) {
        update({ level })
      },
      search(q: string) {
        update({ q })
      },
      resume() {
        update({ follow: true })
      },
      setFollow(follow: boolean) {
        update({ follow })
      },
    }),
    mount(el, ctx, actions) {
      const list = el?.querySelector<HTMLElement>('[data-slot=log-viewer-lines]')
      const input = el?.querySelector<HTMLInputElement>('[data-slot=log-viewer-search]')
      if (!list) return
      const bottom = () => { if (ctx.local().follow) list.scrollTop = list.scrollHeight }
      const mo = new MutationObserver(bottom)
      mo.observe(list, { childList: true, subtree: true })
      let programmatic = false
      const scroll = () => {
        if (programmatic) return
        const atEnd = list.scrollHeight - list.scrollTop - list.clientHeight < 8
        if (atEnd !== ctx.local().follow) actions.setFollow(atEnd)
      }
      const resume = () => { programmatic = true; list.scrollTop = list.scrollHeight; requestAnimationFrame(() => (programmatic = false)) }
      el?.querySelector('[data-slot=log-viewer-resume]')?.addEventListener('click', resume)
      const onInput = () => actions.search(input!.value)
      list.addEventListener('scroll', scroll, { passive: true })
      input?.addEventListener('input', onInput)
      bottom()
      return () => {
        mo.disconnect()
        list.removeEventListener('scroll', scroll)
        input?.removeEventListener('input', onInput)
      }
    },
  })
}
