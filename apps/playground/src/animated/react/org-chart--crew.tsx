/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { OrgChart } from '@registry/react/org-chart'
import { useLog } from '../../components/react/log'
import { ferryCrew, yardTeam } from '../items'

export function Example() {
  const log = useLog()
  const [who, setWho] = useState('noor')
  return (
    <div data-slot="stack">
      <OrgChart people={yardTeam} picked={who} label={'The yard'} onPick={(e) => { setWho(e.person.id); log(`${e.person.name}, ${e.person.role}`) }} />
      <div data-slot="controls"><button type="button" onClick={() => setWho('cook')}>Find the cook</button><button type="button" onClick={() => setWho('capt')}>Find the captain</button></div>
    </div>
  )
}
