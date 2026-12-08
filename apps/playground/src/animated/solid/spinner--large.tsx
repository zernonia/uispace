// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Spinner } from '@registry/solid/spinner'

export function Example() {
  const [size, setSize] = createSignal('lg')
  return (
    <Spinner size={size()} />
  )
}
