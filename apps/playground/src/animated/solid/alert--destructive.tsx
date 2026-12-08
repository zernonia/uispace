// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Alert } from '@registry/solid/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('destructive')
  return (
    <Alert variant={variant()} title={<span>Payment failed</span>}><span>Your card was declined. Update it to keep Pro.</span></Alert>
  )
}
