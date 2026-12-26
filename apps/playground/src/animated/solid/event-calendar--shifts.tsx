// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { EventCalendar } from '@registry/solid/event-calendar'
import { useLog } from '../../components/solid/log'
import { studioWeek, shiftDay } from '../items'

export function Example() {
  const log = useLog()
  const [items, setItems] = createSignal(shiftDay)
  const [span, setSpan] = createSignal('day')
  return (
    <EventCalendar items={items()} period={span()} date={'2027-03-10'} now={'2027-03-10T09:40'} from={5} to={15} step={30} onItemsChange={(e) => { setItems(e.items); log(`${e.change}: ${e.item.title || "a new event"}, ${e.item.start.replace("T", " ")}`) }} onPeriodChange={(e) => { setSpan(e.period); log(`Showing the ${e.period}`) }} />
  )
}
