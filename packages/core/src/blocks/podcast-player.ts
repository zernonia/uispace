// A podcast player: the episode playing, with its art and player, and the episodes to pick from.
import { define } from '../define'

export interface PlayerEpisode { id: string; number: number; title: string; minutes: number; date?: string; image?: string }
type Options = { heading?: string; subheading?: string; show: string; src: string; episodes: PlayerEpisode[]; current?: string; onPick?: (e: { id: string }) => void }

export function createPodcastPlayer(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'show', 'src', 'episodes', 'current'],
    local: { current: '', playing: false },
    reveal: 0.15,
    view: (p, l) => {
      const eps = p.episodes ?? []
      const cur = eps.find((e) => e.id === (l.current || p.current)) ?? eps[0]
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        show: p.show ?? '',
        src: p.src ?? '',
        track: cur ? `#${cur.number} · ${cur.title}` : '',
        title: cur?.title ?? '',
        number: cur ? `Episode ${cur.number}` : '',
        image: cur?.image ?? '',
        playing: l.playing,
        list: eps.map((e) => ({ ...e, on: e.id === cur?.id, meta: [e.date, `${e.minutes} min`].filter(Boolean).join(' · '), label: `Play episode ${e.number}: ${e.title}` })),
      }
    },
    actions: (ctx) => ({
      pick(id: string) {
        if (id === ctx.local().current) return
        ctx.update({ current: id })
        ctx.emit('pick', { id })
      },
      playing(playing: boolean) { ctx.update({ playing }) },
    }),
  })
}
