// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { DonutChart } from '@registry/solid/donut-chart'
import { traffic } from '../items'

export function Example() {
  return (
    <DonutChart data={traffic} label={'Visits'} />
  )
}
