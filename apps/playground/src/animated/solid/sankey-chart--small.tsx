// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { SankeyChart } from '@registry/solid/sankey-chart'
import { useLog } from '../../components/solid/log'
import { ticketStops, ticketFlows, ticketWinter, euro, shopStops, shopFlows } from '../items'

export function Example() {
  const log = useLog()
  const [flows, setFlows] = createSignal(ticketFlows)
  const [season, setSeason] = createSignal('summer')
  return (
    <div class="demo-scene scene-chart scene-chart-wide">
      <div class="scene-chart-head"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span class="scene-range">Point at a stop</span></div>
      <div data-slot="stack">
        <SankeyChart stops={shopStops} flows={shopFlows} label={'March'} format={euro} onPick={(e) => log(`${e.stop.label}`)} />
        <div data-slot="controls"><button type="button" onClick={() => setFlows(ticketFlows)}>Summer</button><button type="button" onClick={() => setFlows(ticketWinter)}>Winter</button></div>
      </div>
    </div>
  )
}
