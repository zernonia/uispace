// Notification preferences as a grid of events by channel. A channel's heading toggles its whole
// column, and “Pause all” dims the grid without losing the choices.
import { define } from '../define'

export interface NotifyEvent { id: string; label: string; text?: string }
type Options = { events: NotifyEvent[]; channels?: string[]; value?: Record<string, string[]>; onChange?: (e: { value: Record<string, string[]>; paused: boolean }) => void }

export function createSettingsNotifications(options: Options) {
  return define(options, {
    props: ['events', 'channels', 'value'],
    defaults: { channels: ['Email', 'Push', 'SMS'], value: {} },
    local: { value: null as Record<string, string[]> | null, paused: false },
    reveal: 0.15,
    view: (p, l) => {
      const value = l.value ?? p.value ?? {}
      const events = p.events ?? []
      const channels = p.channels ?? []
      return {
        paused: l.paused,
        channels: channels.map((c, i) => {
          const all = events.length > 0 && events.every((e) => value[e.id]?.includes(c))
          return { id: c, c, i, all, label: `${all ? 'Turn off' : 'Turn on'} ${c} for everything` }
        }),
        rows: events.map((e, i) => ({ ...e, i, text: e.text ?? '', cells: channels.map((c) => {
          const on = !!value[e.id]?.includes(c)
          return { id: `${e.id}:${c}`, e: e.id, c, on, label: `${e.label} by ${c}` }
        }) })),
      }
    },
    actions: (ctx) => {
      const current = () => ctx.local().value ?? ctx.props().value ?? {}
      const commit = (value: Record<string, string[]>) => {
        ctx.update({ value })
        ctx.emit('change', { value, paused: ctx.local().paused })
      }
      return {
        flip(e: string, c: string) {
          const v = { ...current() }
          const has = v[e]?.includes(c)
          v[e] = has ? v[e].filter((x) => x !== c) : [...(v[e] ?? []), c]
          commit(v)
        },
        column(c: string) {
          const v = { ...current() }
          const events = ctx.props().events ?? []
          const all = events.every((e) => v[e.id]?.includes(c))
          for (const e of events) v[e.id] = all ? (v[e.id] ?? []).filter((x) => x !== c) : [...new Set([...(v[e.id] ?? []), c])]
          commit(v)
        },
        pause() {
          ctx.update({ paused: !ctx.local().paused })
          ctx.emit('change', { value: current(), paused: ctx.local().paused })
        },
      }
    },
  })
}
