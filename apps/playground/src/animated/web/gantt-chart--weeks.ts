// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineGanttChart, type GanttChartElement } from '@registry/web/gantt-chart'
import { log } from '../../components/web/log'
import { kioskPlan } from '../items'

export function mount(root: HTMLElement) {
  defineGanttChart()
  let tasks = kioskPlan
  const el = document.createElement('us-gantt-chart') as GanttChartElement
  const apply = () => {
    el.tasks = tasks
    el.label = 'Ferry kiosk'
    el.today = '2027-03-10'
    el.scale = 'week'
  }
  apply()

  el.addEventListener('taskschange', (event) => {
    const e = (event as CustomEvent).detail
    tasks = e.tasks
    apply()
    log(root, `${e.task.label}: ${e.change}${e.moved.length ? `, ${e.moved.length} moved along` : ''}`)
  })
  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.task.label}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Start over"
  b0.addEventListener('click', () => {
    tasks = kioskPlan
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
