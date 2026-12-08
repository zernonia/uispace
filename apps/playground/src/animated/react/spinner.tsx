/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Spinner } from '@registry/react/spinner'

export function Example() {
  const [size, setSize] = useState('md')
  return (
    <div data-slot="stack">
      <Spinner size={size} />
      <div data-slot="controls"><button type="button" onClick={() => setSize(size === 'sm' ? 'md' : size === 'md' ? 'lg' : 'sm')}>Size</button></div>
    </div>
  )
}
