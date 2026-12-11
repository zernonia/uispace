/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { FlowMap } from '@registry/react/flow-map'
import { worldAtlas, airports, flights, flightsLater, wholeNumber } from '../items'

export function Example() {
  const [flows, setFlows] = useState(flights)
  return (
    <div className="demo-scene scene-map">
      <div className="scene-chart-head"><span><small>Weekly seats, thousands</small><b>Busiest routes</b></span><span className="scene-range">Point at a city</span></div>
      <div data-slot="stack">
        <FlowMap geo={worldAtlas} points={airports} flows={flows} label={'Seats a week (k)'} format={wholeNumber} projection={'mercator'} />
        <div data-slot="controls"><button type="button" onClick={() => setFlows(flows[0].value === flights[0].value ? flightsLater : flights)}>New data</button></div>
      </div>
    </div>
  )
}
