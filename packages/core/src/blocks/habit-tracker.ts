// Habits for the week: tick each day, watch the streaks and the week's ring fill, with a trend
// line per habit.
import { define } from '../define'

export interface Habit { id: string; label: string; icon?: string; days: boolean[]; history?: number[] }
type Options = { heading?: string; subheading?: string; habits: Habit[]; days?: string[]; onToggle?: (e: { id: string; day: number; done: boolean }) => void }

export function createHabitTracker(options: Options) {
  return define(options, {
    props: ['heading', 'subheading', 'habits', 'days'],
    defaults: { days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] },
    local: { marks: {} as Record<string, boolean> },
    reveal: 0.15,
    view: (p, l) => {
      const days = p.days ?? []
      let total = 0, ticked = 0
      const habits = (p.habits ?? []).map((h) => {
        const cells = days.map((d, i) => {
          const on = l.marks[`${h.id}:${i}`] ?? !!h.days[i]
          total++
          if (on) ticked++
          return { id: `${h.id}:${i}`, i, d, on, label: `${h.label}, ${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i] ?? d}` }
        })
        // The best run of days in a row this week.
        let streak = 0, run = 0
        for (const c of cells) { run = c.on ? run + 1 : 0; streak = Math.max(streak, run) }
        return { id: h.id, label: h.label, icon: h.icon ?? '•', cells, history: h.history ?? [], streak: streak ? `Best run: ${streak} ${streak === 1 ? 'day' : 'days'}` : 'Not started', count: `${cells.filter((c) => c.on).length}/${cells.length}` }
      })
      return { heading: p.heading ?? '', subheading: p.subheading ?? '', habits, percent: total ? Math.round((ticked / total) * 100) : 0, summary: `${ticked} of ${total} done this week` }
    },
    actions: (ctx) => ({
      toggle(key: string) {
        const [id, d] = key.split(':')
        const h = ctx.props().habits?.find((x) => x.id === id)
        const was = ctx.local().marks[key] ?? !!h?.days[Number(d)]
        ctx.update({ marks: { ...ctx.local().marks, [key]: !was } })
        ctx.emit('toggle', { id, day: Number(d), done: !was })
      },
    }),
  })
}
