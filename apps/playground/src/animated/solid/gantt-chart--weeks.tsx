// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { GanttChart } from '@registry/solid/gantt-chart'
import { useLog } from '../../components/solid/log'
import { kioskPlan } from '../items'

export function Example() {
  const log = useLog()
  const [tasks, setTasks] = createSignal(kioskPlan)
  return (
    <div data-slot="stack">
      <GanttChart tasks={tasks()} label={'Ferry kiosk'} today={'2027-03-10'} scale={'week'} onTasksChange={(e) => { setTasks(e.tasks); log(`${e.task.label}: ${e.change}${e.moved.length ? `, ${e.moved.length} moved along` : ''}`) }} onPick={(e) => log(`${e.task.label}`)} />
      <div data-slot="controls"><button type="button" onClick={() => setTasks(kioskPlan)}>Start over</button></div>
    </div>
  )
}
