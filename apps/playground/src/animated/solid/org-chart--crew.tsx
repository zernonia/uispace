// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { OrgChart } from '@registry/solid/org-chart'
import { useLog } from '../../components/solid/log'
import { ferryCrew, yardTeam } from '../items'

export function Example() {
  const log = useLog()
  const [who, setWho] = createSignal('noor')
  return (
    <div data-slot="stack">
      <OrgChart people={yardTeam} picked={who()} label={'The yard'} onPick={(e) => { setWho(e.person.id); log(`${e.person.name}, ${e.person.role}`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setWho('cook')}>Find the cook</button><button type="button" onClick={() => setWho('capt')}>Find the captain</button></div>
    </div>
  )
}
