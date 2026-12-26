/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SankeyChart } from '@registry/react/sankey-chart'
import { useLog } from '../../components/react/log'
import { ticketStops, ticketFlows, ticketWinter, euro, shopStops, shopFlows } from '../items'

export function Example() {
  const log = useLog()
  const [flows, setFlows] = useState(ticketFlows)
  const [season, setSeason] = useState('summer')
  return (
    <div className="demo-scene scene-chart scene-chart-wide">
      <div className="scene-chart-head"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span className="scene-range">Point at a stop</span></div>
      <div data-slot="stack">
        <SankeyChart stops={shopStops} flows={shopFlows} label={'March'} format={euro} onPick={(e) => log(`${e.stop.label}`)} />
        <div data-slot="controls"><button type="button" onClick={() => setFlows(ticketFlows)}>Summer</button><button type="button" onClick={() => setFlows(ticketWinter)}>Winter</button></div>
      </div>
    </div>
  )
}
