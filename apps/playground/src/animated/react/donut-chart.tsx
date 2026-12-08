/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DonutChart } from '@registry/react/donut-chart'
import { traffic } from '../items'

export function Example() {
  return (
    <DonutChart data={traffic} label={'Visits'} />
  )
}
