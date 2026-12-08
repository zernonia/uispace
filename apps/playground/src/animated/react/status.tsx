/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Status } from '@registry/react/status'
import { cycle, statuses } from '../items'

export function Example() {
  const [status, setStatus] = useState('online')
  return (
    <div data-slot="stack">
      <Status status={status} />
      <div data-slot="controls"><button type="button" onClick={() => setStatus(cycle(statuses, status))}>Next state</button></div>
    </div>
  )
}
