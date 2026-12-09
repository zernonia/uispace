// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose
// characters scramble into place.
import { define } from '../define'

type Options = { value: string; name?: string; created?: string; keyPrefix?: string; onRotate?: (e: { value: string }) => void; onCopy?: (e: { value: string }) => void }
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
const random = (n: number) => Array.from({ length: n }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('')

export function createApiKey(options: Options) {
  let timers: ReturnType<typeof setTimeout>[] = []
  return define(options, {
    props: ['value', 'name', 'created', 'keyPrefix'],
    defaults: { name: 'Secret key', keyPrefix: 'sk_live_' },
    local: { shown: false, copied: false, override: '', scramble: '' },
    view: (p, l) => {
      const value = l.override || p.value || ''
      const shownText = l.scramble || value
      const prefix = p.keyPrefix ?? ''
      const body = shownText.startsWith(prefix) ? shownText.slice(prefix.length) : shownText
      return {
        name: p.name ?? '', created: p.created ?? '',
        display: l.shown || l.scramble ? shownText : `${prefix}${'•'.repeat(Math.max(8, body.length - 4))}${body.slice(-4)}`,
        shown: l.shown, toggle: l.shown ? 'Hide key' : 'Show key',
        copied: l.copied, copyLabel: l.copied ? 'Copied' : 'Copy',
        rolling: !!l.scramble,
      }
    },
    actions: (ctx) => ({
      reveal() {
        ctx.update({ shown: !ctx.local().shown })
      },
      async copy() {
        const value = ctx.local().override || ctx.props().value
        try { await navigator.clipboard?.writeText(value) } catch {}
        ctx.update({ copied: true })
        ctx.emit('copy', { value })
        timers.push(setTimeout(() => ctx.update({ copied: false }), 1600))
      },
      rotate() {
        const prefix = ctx.props().keyPrefix ?? ''
        const next = `${prefix}${random(Math.max(24, (ctx.props().value ?? '').length - prefix.length))}`
        // Each character settles left to right, the rest still churning.
        const steps = 14
        for (let s = 0; s <= steps; s++) {
          timers.push(setTimeout(() => {
            const fixed = Math.floor((next.length * s) / steps)
            ctx.update({ scramble: s === steps ? '' : next.slice(0, fixed) + random(next.length - fixed), override: s === steps ? next : ctx.local().override })
            if (s === steps) ctx.emit('rotate', { value: next })
          }, s * 45))
        }
      },
    }),
    mount() {
      return () => { timers.forEach(clearTimeout); timers = [] }
    },
  })
}
