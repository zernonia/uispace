/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Spinner } from '@registry/react/spinner'

export function Example() {
  const [size, setSize] = useState('lg')
  return (
    <div className="demo-scene scene-deploy">
      <span className="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
      <Spinner size={size} />
    </div>
  )
}
