// A settings list: switches and choices in groups, each change confirmed with a small "Saved"
// that fades in beside it.
import { define } from '../define'

export interface Setting { id: string; label: string; text?: string; kind: 'switch' | 'choice'; value: boolean | string; options?: string[] }
export interface SettingsGroup { id: string; label: string; items: Setting[] }
type Options = { groups: SettingsGroup[]; onChange?: (e: { id: string; value: boolean | string }) => void }

export function createSettingsList(options: Options) {
  const timers = new Map<string, ReturnType<typeof setTimeout>>()
  return define(options, {
    props: ['groups'],
    local: { values: {} as Record<string, boolean | string>, saved: [] as string[] },
    view: (p, l) => ({
      groups: (p.groups ?? []).map((g) => ({
        id: g.id, label: g.label,
        items: g.items.map((s, i) => {
          const v = s.id in l.values ? l.values[s.id] : s.value
          return { ...s, i, text: s.text ?? '', on: v === true, isSwitch: s.kind === 'switch', isChoice: s.kind === 'choice', saved: l.saved.includes(s.id),
            pick: typeof v === 'string' ? v : null, options: (s.options ?? []).map((o) => ({ id: o, label: o, on: o === v })) }
        }),
      })),
    }),
    actions: (ctx) => {
      const set = (id: string, value: boolean | string) => {
        ctx.update({ values: { ...ctx.local().values, [id]: value }, saved: [...ctx.local().saved.filter((x) => x !== id), id] })
        ctx.emit('change', { id, value })
        clearTimeout(timers.get(id))
        timers.set(id, setTimeout(() => ctx.update({ saved: ctx.local().saved.filter((x) => x !== id) }), 1500))
      }
      const current = (id: string) => {
        if (id in ctx.local().values) return ctx.local().values[id]
        for (const g of ctx.props().groups ?? []) for (const s of g.items) if (s.id === id) return s.value
        return false
      }
      return {
        flip(id: string) { set(id, !current(id)) },
        choose(id: string, value: string) { set(id, value) },
      }
    },
    mount() { return () => timers.forEach(clearTimeout) },
  })
}
