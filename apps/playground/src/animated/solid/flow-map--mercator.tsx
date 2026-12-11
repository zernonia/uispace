// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { FlowMap } from '@registry/solid/flow-map'
import { worldAtlas, airports, flights, flightsLater, wholeNumber } from '../items'

export function Example() {
  const [flows, setFlows] = createSignal(flights)
  return (
    <div class="demo-scene scene-map">
      <div class="scene-chart-head"><span><small>Weekly seats, thousands</small><b>Busiest routes</b></span><span class="scene-range">Point at a city</span></div>
      <div data-slot="stack">
        <FlowMap geo={worldAtlas} points={airports} flows={flows()} label={'Seats a week (k)'} format={wholeNumber} projection={'mercator'} />
        <div data-slot="controls"><button type="button" onClick={() => setFlows(flows()[0].value === flights[0].value ? flightsLater : flights)}>New data</button></div>
      </div>
    </div>
  )
}
