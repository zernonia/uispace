import { createSignal, onSettled, Show } from 'solid-js'
import { HeatmapMap } from '@registry/solid/heatmap-map'
import { loadQuakes, magnitude } from '../shared/quakes'

export function Quakes() {
  const [points, setPoints] = createSignal<Awaited<ReturnType<typeof loadQuakes>>>([])
  const [error, setError] = createSignal('')
  onSettled(() => {
    loadQuakes().then((all) => setPoints(all), (e) => setError(e.message))
  })

  return (
    <div class="quakes">
      <HeatmapMap points={points()} label="Earthquakes" format={magnitude} />
      <Show when={error()}><p role="alert">{error()}</p></Show>
    </div>
  )
}
