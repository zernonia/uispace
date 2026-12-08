// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Alert } from '@registry/solid/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('success')
  return (
    <Alert variant={variant()} title={<span>Saved</span>}><span>Your changes are live.</span></Alert>
  )
}
