/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { ChoroplethMap } from '@registry/react/choropleth-map'
import { worldAtlas, lifeExpectancy, lifeExpectancyLater, wholeNumber } from '../items'

export function Example() {
  const [data, setData] = useState(lifeExpectancy)
  return (
    <div className="demo-scene scene-map">
      <div className="scene-chart-head"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span className="scene-range">Three bands</span></div>
      <div data-slot="stack">
        <ChoroplethMap geo={worldAtlas} data={data} label={'Years'} format={wholeNumber} projection={'natural-earth'} steps={3} />
        <div data-slot="controls"><button type="button" onClick={() => setData(data[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy)}>New data</button></div>
      </div>
    </div>
  )
}
