// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Status } from '@registry/solid/status'
import { cycle, statuses } from '../items'

export function Example() {
  const [status, setStatus] = createSignal('degraded')
  return (
    <Status status={status()} label={'Slow API responses'} />
  )
}
