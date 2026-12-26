/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PersonaGroup } from '@registry/react/persona-group'
import { useLog } from '../../components/react/log'
import { roomPeople, nextSpeaker } from '../items'

export function Example() {
  const log = useLog()
  const [talking, setTalking] = useState('ines')
  return (
    <div className="demo-scene scene-room">
      <span className="scene-who"><b>Friday demo</b><small>8 people · 24:10</small></span>
      <div data-slot="stack">
        <PersonaGroup people={roomPeople} speaking={talking} label={'On the call'} onSelect={(e) => { setTalking(e.person.id); log(`${e.person.name} has the floor`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setTalking(nextSpeaker(talking))}>Next speaker</button><button type="button" onClick={() => setTalking('')}>Quiet</button></div>
      </div>
    </div>
  )
}
