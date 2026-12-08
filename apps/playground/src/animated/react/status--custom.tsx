/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Status } from '@registry/react/status'
import { cycle, statuses } from '../items'

export function Example() {
  const [status, setStatus] = useState('degraded')
  return (
    <Status status={status} label={'Slow API responses'} />
  )
}
