// A download call to action: pick the platform, and the button fills like a progress bar before
// saying it is on its way. The app icon floats beside it.
import { define } from '../define'

export interface Platform { id: string; label: string; detail?: string }
type Options = { heading: string; subheading?: string; app?: string; version?: string; platforms: Platform[]; onDownload?: (e: { platform: string }) => void }

export function createCtaDownload(options: Options) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return define(options, {
    props: ['heading', 'subheading', 'app', 'version', 'platforms'],
    defaults: { subheading: '', app: 'App', version: '' },
    local: { platform: '', phase: 'idle' as 'idle' | 'busy' | 'done' },
    reveal: 0.25,
    view: (p, l) => {
      const list = p.platforms ?? []
      const cur = list.find((x) => x.id === l.platform) ?? list[0]
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '', app: p.app ?? '', mark: (p.app ?? 'A').slice(0, 1),
        version: p.version ?? '', detail: cur?.detail ?? '', busy: l.phase === 'busy', done: l.phase === 'done',
        label: l.phase === 'busy' ? 'Preparing…' : l.phase === 'done' ? 'Download started' : `Download for ${cur?.label ?? ''}`,
        platformPick: cur?.id ?? null,
        platforms: list.map((x) => ({ ...x, on: x.id === cur?.id })),
      }
    },
    actions: (ctx) => ({
      choose(id: string) {
        clearTimeout(timer)
        ctx.update({ platform: id, phase: 'idle' })
      },
      download() {
        if (ctx.local().phase === 'busy') return
        const platform = ctx.local().platform || ctx.props().platforms?.[0]?.id || ''
        ctx.update({ phase: 'busy' })
        timer = setTimeout(() => {
          ctx.update({ phase: 'done' })
          ctx.emit('download', { platform })
          timer = setTimeout(() => ctx.update({ phase: 'idle' }), 2600)
        }, 1200)
      },
    }),
    mount: () => () => clearTimeout(timer),
  })
}
