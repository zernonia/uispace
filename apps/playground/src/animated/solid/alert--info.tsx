// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Alert } from '@registry/solid/alert'
import { cycle, alertVariants } from '../items'

export function Example() {
  const [variant, setVariant] = createSignal('info')
  return (
    <Alert variant={variant()} title={<span>Heads up</span>}><span>Maintenance is planned for Sunday at 02:00 UTC.</span></Alert>
  )
}
