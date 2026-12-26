<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import EventCalendar from '@registry/svelte/event-calendar.svelte'
  import { useLog } from '../../components/svelte/log'
  import { studioWeek, shiftDay } from '../items'

  const log = useLog()
  let items = $state(shiftDay)
  let span = $state('day')
</script>

<EventCalendar items={items} period={span} date={'2027-03-10'} now={'2027-03-10T09:40'} from={5} to={15} step={30} onitemschange={(e) => { items = e.items; log(`${e.change}: ${e.item.title || "a new event"}, ${e.item.start.replace("T", " ")}`) }} onperiodchange={(e) => { span = e.period; log(`Showing the ${e.period}`) }} />
