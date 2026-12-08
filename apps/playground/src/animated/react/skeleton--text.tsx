/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Skeleton } from '@registry/react/skeleton'

export function Example() {
  const [loading, setLoading] = useState(true)
  return (
    <div data-slot="stack">
      <Skeleton loading={loading} lines={2} avatar={false}><div className="skeleton-demo"><span className="skeleton-demo-avatar">Z</span><div><b>zernonia</b><p>Shipped 20 more Pro scenes today.</p></div></div></Skeleton>
      <div data-slot="controls"><button type="button" onClick={() => setLoading(!loading)}>Toggle loading</button></div>
    </div>
  )
}
