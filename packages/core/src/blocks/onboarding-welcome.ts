// A three-step welcome: what you do, what you are here for, then a ready screen. Steps slide
// sideways, the progress bar follows, and the last step bursts into dots.
import { define } from '../define'

export interface Choice { id: string; label: string; emoji?: string }
type Options = { product?: string; question?: string; hint?: string; interestsQuestion?: string; roles: Choice[]; interests: Choice[]; onFinish?: (e: { role: string; interests: string[] }) => void }

export function createOnboardingWelcome(options: Options) {
  return define(options, {
    props: ['product', 'question', 'hint', 'interestsQuestion', 'roles', 'interests'],
    defaults: { product: '', question: 'What do you do?', hint: 'We’ll tune things to fit.', interestsQuestion: 'What are you here for?' },
    local: { step: 0, role: '', interests: [] as string[] },
    reveal: 0.2,
    view: (p, l) => ({
      product: p.product ?? '', question: p.question ?? '', hint: p.hint ?? '', next2: p.interestsQuestion ?? '', step: l.step, shift: `${l.step * -100}%`, pct: `${((l.step + 1) / 3) * 100}%`, count: `Step ${l.step + 1} of 3`,
      first: l.step === 0, last: l.step === 2,
      canNext: l.step === 0 ? !!l.role : l.step === 1 ? l.interests.length > 0 : true,
      next: l.step === 1 ? 'Finish' : 'Continue',
      rolePick: l.role || null,
      roles: (p.roles ?? []).map((c, i) => ({ ...c, i, emoji: c.emoji ?? '', on: c.id === l.role })),
      interests: (p.interests ?? []).map((c, i) => ({ ...c, i, emoji: c.emoji ?? '', on: l.interests.includes(c.id) })),
      picked: `${l.interests.length} picked`,
      summary: (p.interests ?? []).filter((c) => l.interests.includes(c.id)).map((c) => c.label).join(', '),
      dots: Array.from({ length: 14 }, (_, i) => ({ id: String(i), i, hue: (i * 47) % 360 })),
      tabs: [0, 1, 2].map((i) => ({ id: String(i), hidden: i !== l.step })),
    }),
    actions: (ctx) => ({
      role(id: string) {
        ctx.update({ role: id })
      },
      interest(id: string) {
        const s = ctx.local().interests
        ctx.update({ interests: s.includes(id) ? s.filter((x) => x !== id) : [...s, id] })
      },
      next() {
        const l = ctx.local()
        if (l.step >= 2) return
        ctx.update({ step: l.step + 1 })
        if (l.step + 1 === 2) ctx.emit('finish', { role: l.role, interests: l.interests })
      },
      back() {
        ctx.update({ step: Math.max(0, ctx.local().step - 1) })
      },
      restart() {
        ctx.update({ step: 0, role: '', interests: [] })
      },
    }),
  })
}
