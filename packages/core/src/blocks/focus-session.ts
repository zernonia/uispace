// A focus session: a timer beside today's tasks; finishing a session counts it, and ticking
// tasks fills the ring.
import { define } from '../define'
import type { Todo } from '../components/todo-check'
export type { Todo }

type Options = { heading?: string; subheading?: string; tasks: Todo[]; minutes?: number; onSession?: (e: { sessions: number }) => void }

export function createFocusSession(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'tasks', 'minutes'],
    defaults: { minutes: 25 },
    local: { sessions: 0, done: null as Record<string, boolean> | null },
    reveal: 0.15,
    view: (p, l) => {
      const tasks = p.tasks ?? []
      const done = tasks.filter((t) => (l.done?.[t.id] ?? t.done)).length
      return {
        heading: p.heading ?? '', subheading: p.subheading ?? '',
        tasks,
        duration: (p.minutes ?? 25) * 60,
        percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
        doneText: `${done} of ${tasks.length} tasks`,
        sessions: l.sessions,
        sessionText: l.sessions ? `${l.sessions} ${l.sessions === 1 ? 'session' : 'sessions'} today` : 'No sessions yet today',
        dots: Array.from({ length: 4 }, (_, i) => ({ id: String(i), on: i < l.sessions % 5 })),
      }
    },
    actions: (ctx) => ({
      complete() {
        const sessions = ctx.local().sessions + 1
        ctx.update({ sessions })
        ctx.emit('session', { sessions })
      },
      toggle(id: string, done: boolean) { ctx.update({ done: { ...(ctx.local().done ?? {}), [id]: done } }) },
    }),
  })
}
