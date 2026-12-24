// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Skeleton } from '@registry/solid/skeleton'

export function Example() {
  const [loading, setLoading] = createSignal(true)
  return (
    <div class="demo-scene scene-steps">
      <div data-slot="stack">
        <Skeleton loading={loading()} lines={5} avatar={false}><div class="skeleton-demo"><span class="skeleton-demo-avatar" data-who="maya"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div></Skeleton>
        <div data-slot="controls"><button type="button" onClick={() => setLoading(!loading())}>Toggle loading</button></div>
      </div>
    </div>
  )
}
