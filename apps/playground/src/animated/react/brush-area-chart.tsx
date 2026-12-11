/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BrushAreaChart } from '@registry/react/brush-area-chart'
import { sunspotSeries, sunspots, sunspotRange, wholeNumber } from '../items'

export function Example() {
  return (
    <div className="demo-scene scene-chart scene-chart-wide">
      <div className="scene-chart-head"><span><small>Solar cycle 25 forecast</small><b>Sunspot number</b></span><span className="scene-range">Drag the window below</span></div>
      <BrushAreaChart series={sunspotSeries} data={sunspots} range={sunspotRange} format={wholeNumber} />
    </div>
  )
}
