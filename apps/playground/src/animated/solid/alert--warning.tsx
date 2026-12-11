// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Alert } from '@registry/solid/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('warning')
  return (
    <Alert variant={variant()} title={<span>Card expires soon</span>}><span>Update it before 1 January to keep Pro.</span></Alert>
  )
}
