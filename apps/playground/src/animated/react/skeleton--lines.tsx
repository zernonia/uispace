/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Skeleton } from '@registry/react/skeleton'

export function Example() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="demo-scene scene-steps">
      <div data-slot="stack">
        <Skeleton loading={loading} lines={5} avatar={false}><div className="skeleton-demo"><span className="skeleton-demo-avatar" data-who="maya"></span><div><b>Maya Chen</b><p>Back from Kyoto with 900 photos and one very full suitcase.</p></div></div></Skeleton>
        <div data-slot="controls"><button type="button" onClick={() => setLoading(!loading)}>Toggle loading</button></div>
      </div>
    </div>
  )
}
