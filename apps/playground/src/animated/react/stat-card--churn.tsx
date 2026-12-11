/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { StatCard } from '@registry/react/stat-card'

export function Example() {
  return (
    <StatCard label={'Churn'} value={3.1} previous={4.2} format={'percent'} points={[4.8, 4.6, 4.5, 4.2, 4.3, 3.9, 3.7, 3.4, 3.3, 3.1]} better={'down'} />
  )
}
