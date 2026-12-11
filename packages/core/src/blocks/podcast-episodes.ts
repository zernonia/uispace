// A podcast's episodes: playing one lights an equaliser on its cover and runs its progress bar;
// the latest episode leads, large.
import { define } from '../define'

export interface Episode { id: string; number: number; title: string; text: string; minutes: number; date: string; hue?: number; /** Cover art. */ image?: string }
type Options = { show: string; heading?: string; episodes: Episode[]; onPlay?: (e: { id: string; playing: boolean }) => void }
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function createPodcastEpisodes(options: Options) {
  let timer: ReturnType<typeof setInterval> | undefined
  return define(options, {
    props: ['show', 'heading', 'episodes'],
    defaults: { heading: 'Latest episodes' },
    local: { playing: '', at: {} as Record<string, number> },
    reveal: 0.15,
    view: (p, l) => {
      const eps = (p.episodes ?? []).map((e, i) => {
        const at = l.at[e.id] ?? 0
        const total = e.minutes * 60
        const on = l.playing === e.id
        return { ...e, i, on, hue: e.hue ?? (i * 47 + 280) % 360, no: `Episode ${e.number}`, length: `${e.minutes} min`, pct: `${(at / total) * 100}%`, started: at > 0,
          time: at > 0 ? `${clock(at)} / ${clock(total)}` : `${e.minutes} min`, label: `${on ? 'Pause' : 'Play'} episode ${e.number}: ${e.title}` }
      })
      return { show: p.show ?? '', heading: p.heading ?? '', lead: eps.slice(0, 1), rest: eps.slice(1) }
    },
    actions: (ctx) => ({
      toggle(id: string) {
        const playing = ctx.local().playing === id ? '' : id
        clearInterval(timer)
        ctx.update({ playing })
        ctx.emit('play', { id, playing: !!playing })
        if (!playing) return
        // A stand-in clock: a minute of the episode per second, so progress is visible.
        timer = setInterval(() => {
          const ep = ctx.props().episodes?.find((e) => e.id === playing)
          if (!ep) return
          const at = Math.min(ep.minutes * 60, (ctx.local().at[playing] ?? 0) + 15)
          ctx.update({ at: { ...ctx.local().at, [playing]: at } })
          if (at >= ep.minutes * 60) { clearInterval(timer); ctx.update({ playing: '' }) }
        }, 250)
      },
    }),
    mount: () => () => clearInterval(timer),
  })
}
