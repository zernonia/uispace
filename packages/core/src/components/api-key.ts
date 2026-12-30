// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose
// characters scramble into place. The key is your server's to make: rolling asks for one (`rotate`),
// and the characters settle when the new `value` arrives.
import { copyText } from '../copy'
import { define, type Ctx } from '../define'

type Options = { value: string; name?: string; created?: string; keyPrefix?: string; onRotate?: (e: { previous: string }) => void; onCopy?: (e: { value: string }) => void }
type Local = { shown: boolean; copied: boolean; failed: boolean; waiting: boolean; scramble: string }
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
/** Characters to look at while a key is on its way: never a key. */
const noise = (n: number) => Array.from({ length: Math.max(0, n) }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join('')
const STEP = 45, STEPS = 14, PATIENCE = 10_000

export function createApiKey(options: Options) {
  let hold!: Ctx<Options, Local>
  let churn: ReturnType<typeof setInterval> | undefined, late: ReturnType<typeof setTimeout> | undefined, tick: ReturnType<typeof setTimeout> | undefined
  const quiet = () => { clearInterval(churn); clearTimeout(late) }
  const still = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  /** Each character settles left to right, the rest still churning. */
  const settle = (next: string) => {
    quiet()
    if (still()) { hold.update({ waiting: false, scramble: '' }); return }
    let s = 0
    const step = () => {
      const fixed = Math.floor((next.length * s) / STEPS)
      if (s++ < STEPS) { hold.update({ waiting: false, scramble: next.slice(0, fixed) + noise(next.length - fixed) }); return }
      quiet()
      hold.update({ scramble: '' })
    }
    churn = setInterval(step, STEP)
    step()
  }
  const c = define(options, {
    props: ['value', 'name', 'created', 'keyPrefix'],
    defaults: { name: 'Secret key', keyPrefix: 'sk_live_' },
    local: { shown: false, copied: false, failed: false, waiting: false, scramble: '' } as Local,
    view: (p, l) => {
      const shownText = l.scramble || p.value || ''
      const prefix = p.keyPrefix ?? ''
      const body = shownText.startsWith(prefix) ? shownText.slice(prefix.length) : shownText
      return {
        name: p.name ?? '', created: p.created ?? '',
        display: l.shown || l.scramble ? shownText : `${prefix}${'•'.repeat(Math.max(8, body.length - 4))}${body.slice(-4)}`,
        shown: l.shown, toggle: l.shown ? 'Hide key' : 'Show key',
        copied: l.copied, copyLabel: l.copied ? 'Copied' : l.failed ? 'Copy failed' : 'Copy',
        rolling: l.waiting || !!l.scramble,
      }
    },
    actions: (ctx) => {
      hold = ctx
      return {
        reveal() {
          ctx.update({ shown: !ctx.local().shown })
        },
        async copy() {
          const value = ctx.props().value ?? '', ok = await copyText(value)
          ctx.update({ copied: ok, failed: !ok })
          if (ok) ctx.emit('copy', { value })
          clearTimeout(tick)
          tick = setTimeout(() => ctx.update({ copied: false, failed: false }), 1600)
        },
        rotate() {
          const l = ctx.local(), previous = ctx.props().value ?? '', prefix = ctx.props().keyPrefix ?? ''
          if (l.waiting || l.scramble) return
          ctx.update({ waiting: true })
          if (!still()) churn = setInterval(() => ctx.update({ scramble: prefix + noise(previous.length - prefix.length) }), STEP)
          // No new key came: the one there was is still the key.
          late = setTimeout(() => { quiet(); ctx.update({ waiting: false, scramble: '' }) }, PATIENCE)
          ctx.emit('rotate', { previous })
        },
      }
    },
    mount() {
      return () => { quiet(); clearTimeout(tick); if (hold.local().waiting || hold.local().scramble) hold.update({ waiting: false, scramble: '' }) }
    },
  })
  return {
    ...c,
    setValue(value: string) {
      const was = hold.props().value
      c.setValue(value)
      if (hold.local().waiting && value && value !== was) settle(value)
    },
  }
}
