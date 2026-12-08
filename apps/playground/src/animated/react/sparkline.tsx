/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Sparkline } from '@registry/react/sparkline'
import { sparkSets } from '../items'

export function Example() {
  return (
    <Sparkline data={sparkSets[0]} label={'Signups this week'} />
  )
}
