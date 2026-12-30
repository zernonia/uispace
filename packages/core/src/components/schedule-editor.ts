// Schedule editor: "every weekday at 9:00" from plain choices, and the cron rule that says it.
// Reads a rule it can show back into the same choices, and lists the next few runs.
import { define } from '../define'

export type ScheduleEvery = 'hour' | 'day' | 'week' | 'month'
type Options = { value?: string; label?: string; runs?: number; from?: string; onValueChange?: (e: { value: string; text: string }) => void }
type Plan = { every: ScheduleEvery; minute: number; hour: number; days: number[]; date: number }

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const two = (n: number) => String(n).padStart(2, '0')
const th = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'}`

function dayList(field: string): number[] | null {
  const out = new Set<number>()
  for (const part of field.split(',')) {
    const m = /^(\d)(?:-(\d))?$/.exec(part)
    // 5-1 is no range in cron: it isn't a rule to show, rather than a week with no days.
    if (!m || Number(m[1]) > 7 || Number(m[2] ?? 0) > 7 || Number(m[2] ?? m[1]) < Number(m[1])) return null
    for (let d = Number(m[1]); d <= Number(m[2] ?? m[1]); d++) out.add(d % 7)
  }
  return [...out].sort()
}
/** A cron rule as a plan, or null when these choices can't show it. */
export function readSchedule(rule: string): Plan | null {
  const f = rule.trim().split(/\s+/)
  if (f.length !== 5 || f[3] !== '*' || !/^\d{1,2}$/.test(f[0]) || Number(f[0]) > 59) return null
  const base = { minute: Number(f[0]), hour: 9, days: [1, 2, 3, 4, 5], date: 1 }
  if (f[1] === '*') return f[2] === '*' && f[4] === '*' ? { ...base, every: 'hour' } : null
  if (!/^\d{1,2}$/.test(f[1]) || Number(f[1]) > 23) return null
  const at = { ...base, hour: Number(f[1]) }
  if (f[2] === '*' && f[4] === '*') return { ...at, every: 'day' }
  if (f[2] === '*') {
    const days = dayList(f[4])
    return days && { ...at, every: 'week', days }
  }
  return f[4] === '*' && /^\d{1,2}$/.test(f[2]) && Number(f[2]) >= 1 && Number(f[2]) <= 31 ? { ...at, every: 'month', date: Number(f[2]) } : null
}
/** The cron rule of a plan. */
export function writeSchedule(p: Plan): string {
  const d = [...p.days].sort().join()
  const days = d === '1,2,3,4,5' ? '1-5' : d
  return p.every === 'hour' ? `${p.minute} * * * *` : `${p.minute} ${p.hour} ${p.every === 'month' ? p.date : '*'} * ${p.every === 'week' ? days : '*'}`
}
function say(p: Plan) {
  const at = `at ${two(p.hour)}:${two(p.minute)}`
  if (p.every === 'hour') return p.minute ? `Every hour, ${p.minute} minute${p.minute === 1 ? '' : 's'} past` : 'Every hour, on the hour'
  if (p.every === 'day') return `Every day ${at}`
  if (p.every === 'month') return `On the ${th(p.date)} of every month ${at}`
  const d = [...p.days].sort().join()
  if (d === '1,2,3,4,5') return `Every weekday ${at}`
  if (d === '0,6') return `Every weekend day ${at}`
  if (p.days.length === 7) return `Every day ${at}`
  const names = [1, 2, 3, 4, 5, 6, 0].filter((n) => p.days.includes(n)).map((n) => DAYS[n])
  return `Every ${names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]} ${at}`
}
function upcoming(p: Plan, from: Date, n: number) {
  const out: Date[] = []
  const t = new Date(from)
  t.setSeconds(0, 0)
  if (p.every === 'hour') {
    t.setMinutes(p.minute)
    if (t <= from) t.setHours(t.getHours() + 1)
    for (let i = 0; i < n; i++) { out.push(new Date(t)); t.setHours(t.getHours() + 1) }
    return out
  }
  t.setHours(p.hour, p.minute)
  for (let i = 0; out.length < n && i < 800; i++) {
    const fits = p.every === 'day' || (p.every === 'week' ? p.days.includes(t.getDay()) : t.getDate() === p.date)
    if (fits && t > from) out.push(new Date(t))
    t.setDate(t.getDate() + 1)
  }
  return out
}

export function createScheduleEditor(options: Options) {
  let root: HTMLElement | undefined
  const start: Plan = { every: 'week', minute: 0, hour: 9, days: [1, 2, 3, 4, 5], date: 1 }
  type Local = { plan: Plan; ready: boolean }
  const view = (p: Options, l: Local) => {
    const plan = l.plan
    const now = p.from ? new Date(p.from) : new Date()
    const fmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
    return {
      label: p.label ?? 'Schedule',
      every: plan.every as string,
      choices: (['hour', 'day', 'week', 'month'] as const).map((id) => ({ id: id as string, label: id[0].toUpperCase() + id.slice(1) })),
      days: [1, 2, 3, 4, 5, 6, 0].map((n) => ({ id: n, name: DAYS[n], short: DAYS[n].slice(0, 2), on: plan.days.includes(n) })),
      showDays: plan.every === 'week',
      showDate: plan.every === 'month',
      showTime: plan.every !== 'hour',
      showMinute: plan.every === 'hour',
      time: `${two(plan.hour)}:${two(plan.minute)}`,
      minute: plan.minute,
      date: plan.date,
      late: plan.every === 'month' && plan.date > 28,
      text: say(plan),
      rule: writeSchedule(plan),
      // Dates differ between a server and a browser: listed once mounted.
      runs: l.ready ? upcoming(plan, now, p.runs ?? 3).map((d, i) => ({ id: d.toISOString(), i, day: fmt.format(d), time: `${two(d.getHours())}:${two(d.getMinutes())}` })) : [],
    }
  }
  const sync = (v: { time: string; minute: number; date: number }) => {
    for (const [part, value] of [['time', v.time], ['minute', v.minute], ['date', v.date]] as const) {
      const f = root?.querySelector<HTMLInputElement>(`[data-field="${part}"]`)
      if (f && document.activeElement !== f && f.value !== String(value)) f.value = String(value)
    }
  }
  const c = define(options, {
    props: ['value', 'label', 'runs', 'from'],
    local: { plan: readSchedule(options.value ?? '') ?? start, ready: false } as Local,
    view,
    actions: (ctx) => {
      const change = (next: Partial<Plan>) => {
        const plan = { ...ctx.local().plan, ...next }
        ctx.update({ plan })
        ctx.emit('valueChange', { value: writeSchedule(plan), text: say(plan) })
      }
      return {
        /** How often it runs: hour, day, week or month. */
        repeat(every: ScheduleEvery) { if (every !== ctx.local().plan.every) change({ every }) },
        /** Add or drop a day of the week (0 is Sunday). The last one stays. */
        day(n: number) {
          const { days } = ctx.local().plan
          const next = days.includes(n) ? days.filter((d) => d !== n) : [...days, n].sort()
          if (next.length) change({ days: next })
        },
        at(time: string) {
          const m = /^(\d{1,2}):(\d{2})/.exec(time)
          if (m && Number(m[1]) < 24 && Number(m[2]) < 60) change({ hour: Number(m[1]), minute: Number(m[2]) })
        },
        minutePast(n: number) { if (n >= 0 && n < 60) change({ minute: Math.round(n) }) },
        onDate(n: number) { if (n >= 1 && n <= 31) change({ date: Math.round(n) }) },
        read(rule: string) {
          const plan = readSchedule(rule)
          if (plan && rule !== writeSchedule(ctx.local().plan)) ctx.update({ plan })
        },
      }
    },
    mount(el, ctx, actions) {
      root = el
      ctx.update({ ready: true })
      const onInput = (e: Event) => {
        const f = e.target as HTMLInputElement
        if (!f.dataset?.field || f.value === '') return
        if (f.dataset.field === 'time') actions.at(f.value)
        else if (f.dataset.field === 'minute') actions.minutePast(Number(f.value))
        else actions.onDate(Number(f.value))
      }
      const run = () => sync(view(ctx.props(), ctx.local()))
      const watch = new MutationObserver(run)
      if (el) watch.observe(el, { childList: true, subtree: true })
      el?.addEventListener('input', onInput)
      el?.addEventListener('focusout', run)
      run()
      return () => { watch.disconnect(); el?.removeEventListener('input', onInput); el?.removeEventListener('focusout', run) }
    },
  })
  return { ...c, setValue(v: string | undefined) { c.setOptions({ value: v }); if (v) c.read(v) } }
}
