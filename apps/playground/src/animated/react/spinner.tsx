/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Spinner } from '@registry/react/spinner'

export function Example() {
  const [size, setSize] = useState('md')
  return (
    <div className="demo-scene scene-deploy">
      <span className="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
      <div data-slot="stack">
        <Spinner size={size} />
        <div data-slot="controls"><button type="button" onClick={() => setSize(size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm')}>Size</button></div>
      </div>
    </div>
  )
}
