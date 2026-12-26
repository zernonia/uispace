// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Orbit } from '@registry/solid/orbit'
import { useLog } from '../../components/solid/log'
import { orbitTeam } from '../items'

export function Example() {
  const log = useLog()
  return (
    <Orbit items={orbitTeam} label={'The team'} onSelect={(e) => log(`Say hello to ${e.item.label}`)}><span class="orbit-hub"><b>9</b><small>online now</small></span></Orbit>
  )
}
