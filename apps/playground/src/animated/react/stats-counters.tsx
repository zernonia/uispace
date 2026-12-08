/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { StatsCounters } from '@registry/react/stats-counters'
import { statList } from '../items'

export function Example() {
  return (
    <StatsCounters heading={'Numbers that matter'} subtitle={'What teams see in their first quarter.'} items={statList} />
  )
}
