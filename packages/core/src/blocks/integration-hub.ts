// An integration hub: switch integrations on and the beams draw from them into your app.
import { define } from '../define'
import type { BeamNode } from '../components/animated-beam'
export type { BeamNode }

export interface Integration { id: string; label: string; icon: string; text: string; on?: boolean }
type Options = { heading?: string; subheading?: string; integrations: Integration[]; hub?: string; outputs?: BeamNode[]; onToggle?: (e: { id: string; on: boolean }) => void }

export function createIntegrationHub(options: Options) {
  let memo = { key: '', from: [] as BeamNode[] }
  return define(options, {
    props: ['heading', 'subheading', 'integrations', 'hub', 'outputs'],
    defaults: { hub: 'App', outputs: [] },
    local: { on: {} as Record<string, boolean> },
    reveal: 0.15,
    view: (p, l) => {
      const list = (p.integrations ?? []).map((x) => ({ ...x, on: l.on[x.id] ?? !!x.on }))
      const active = list.filter((x) => x.on)
      const key = active.map((x) => x.id).join()
      if (memo.key !== key) memo = { key, from: active.map(({ id, label, icon }) => ({ id, label, icon })) }
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', list: list.map((x) => ({ ...x, label2: `${x.on ? 'Disconnect' : 'Connect'} ${x.label}` })), from: memo.from, to: p.outputs ?? [], hub: p.hub ?? '', count: `${active.length} connected` }
    },
    actions: (ctx) => ({
      toggle(id: string) {
        const it = ctx.props().integrations?.find((x) => x.id === id)
        const on = !(ctx.local().on[id] ?? !!it?.on)
        ctx.update({ on: { ...ctx.local().on, [id]: on } })
        ctx.emit('toggle', { id, on })
      },
    }),
  })
}
