<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import GanttChart from '@registry/svelte/gantt-chart.svelte'
  import { useLog } from '../../components/svelte/log'
  import { kioskPlan } from '../items'

  const log = useLog()
  let tasks = $state(kioskPlan)
</script>

<div data-slot="stack">
  <GanttChart tasks={tasks} label={'Ferry kiosk'} today={'2027-03-10'} scale={'week'} ontaskschange={(e) => { tasks = e.tasks; log(`${e.task.label}: ${e.change}${e.moved.length ? `, ${e.moved.length} moved along` : ''}`) }} onpick={(e) => log(`${e.task.label}`)} />
  <div data-slot="controls"><button type="button" onclick={() => (tasks = kioskPlan)}>Start over</button></div>
</div>
