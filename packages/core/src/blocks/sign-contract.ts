// Sign a contract: read the terms, sign in the pad (Sign waits for a signature), and it is
// marked signed.
import { define } from '../define'
import type { Step } from '../components/steps'
import type { StatusKind } from '../components/status'
export type { Step, StatusKind }

type Options = { heading?: string; subheading?: string; title: string; terms?: string[]; signer?: string; onSign?: (e: { name: string }) => void }

const STEPS: Step[] = [{ id: 'read', label: 'Read' }, { id: 'sign', label: 'Sign' }, { id: 'done', label: 'Done' }]

export function createSignContract(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'title', 'terms', 'signer'],
    defaults: { signer: 'Ada Lovelace', terms: [] },
    local: { empty: true, signed: false },
    reveal: 0.15,
    view: (p, l) => ({
      heading: p.heading ?? '', subheading: p.subheading ?? '',
      title: p.title ?? '',
      terms: (p.terms ?? []).map((t, i) => ({ id: String(i), t })),
      steps: STEPS,
      current: l.signed ? 2 : l.empty ? 0 : 1,
      canSign: !l.empty && !l.signed,
      signed: l.signed,
      status: (l.signed ? 'online' : 'maintenance') as StatusKind,
      statusLabel: l.signed ? `Signed by ${p.signer}` : 'Awaiting signature',
      signer: p.signer ?? '',
    }),
    actions: (ctx) => ({
      drawn(empty: boolean) { if (empty !== ctx.local().empty && !ctx.local().signed) ctx.update({ empty }) },
      sign() {
        if (ctx.local().empty || ctx.local().signed) return
        ctx.update({ signed: true })
        ctx.emit('sign', { name: ctx.props().signer ?? '' })
      },
    }),
  })
}
