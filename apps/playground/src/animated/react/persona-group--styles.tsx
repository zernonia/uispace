/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PersonaGroup } from '@registry/react/persona-group'
import { useLog } from '../../components/react/log'
import { roomPeople, nextSpeaker, personaStyles } from '../items'

export function Example() {
  const log = useLog()
  const [talking, setTalking] = useState('ines')
  return (
    <div className="demo-scene scene-room">
      <span className="scene-who"><b>Kenji, thirteen ways</b><small>Point at one</small></span>
      <PersonaGroup people={personaStyles} label={'Styles'} onSelect={(e) => { setTalking(e.person.id); log(`${e.person.label}`) }} />
    </div>
  )
}
