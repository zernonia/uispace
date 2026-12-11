/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { BudgetPlanner } from '@registry/react/budget-planner'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  return (
    <BudgetPlanner heading={'Plan your month'} subheading={'Slide the splits; the money follows.'} income={5400} onChange={(e) => log(`Needs ${e.needs}, wants ${e.wants}, savings ${e.savings}`)} />
  )
}
