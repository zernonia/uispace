/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { QuakeWatch } from '@registry/react/quake-watch'
import { useLog } from '../../components/react/log'
import { quakes } from '../items'

export function Example() {
  const log = useLog()
  return (
    <QuakeWatch heading={'Earthquakes this month'} subheading={'Magnitude 4.5 and up, along the plate edges.'} points={quakes} onFilter={(e) => log(`Magnitude ${e.minimum}+`)} />
  )
}
