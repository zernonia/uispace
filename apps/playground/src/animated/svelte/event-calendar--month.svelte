<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import EventCalendar from '@registry/svelte/event-calendar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { studioWeek } from '../items'

  const log = useLog()
  let items = $state(studioWeek)
  let span = $state('month')
</script>

<EventCalendar items={items} period={span} date={'2027-03-10'} now={'2027-03-10T11:20'} from={7} to={21} onitemschange={(e) => { items = e.items; log(`${e.change}: ${e.item.title || "a new event"}, ${e.item.start.replace("T", " ")}`) }} onperiodchange={(e) => { span = e.period; log(`Showing the ${e.period}`) }} />
