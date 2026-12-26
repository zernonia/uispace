/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Orbit } from '@registry/react/orbit'
import { useLog } from '../../components/react/log'
import { orbitTeam, orbitTools } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Orbit items={orbitTools} label={'Works with'} rings={1} seconds={18} onSelect={(e) => log(`Say hello to ${e.item.label}`)}><span className="orbit-hub"><b>6</b><small>apps linked</small></span></Orbit>
  )
}
