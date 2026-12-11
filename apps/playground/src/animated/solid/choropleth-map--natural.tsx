// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { ChoroplethMap } from '@registry/solid/choropleth-map'
import { worldAtlas, lifeExpectancy, lifeExpectancyLater, wholeNumber } from '../items'

export function Example() {
  const [data, setData] = createSignal(lifeExpectancy)
  return (
    <div class="demo-scene scene-map">
      <div class="scene-chart-head"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span class="scene-range">Three bands</span></div>
      <div data-slot="stack">
        <ChoroplethMap geo={worldAtlas} data={data()} label={'Years'} format={wholeNumber} projection={'natural-earth'} steps={3} />
        <div data-slot="controls"><button type="button" onClick={() => setData(data()[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy)}>New data</button></div>
      </div>
    </div>
  )
}
