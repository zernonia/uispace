/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PersonaGroup } from '@registry/react/persona-group'
import { useLog } from '../../components/react/log'
import { roomPeople, nextSpeaker, personaAgents } from '../items'

export function Example() {
  const log = useLog()
  const [talking, setTalking] = useState('ines')
  return (
    <div className="demo-scene scene-room">
      <span className="scene-who"><b>Launch report</b><small>4 agents · 2 working</small></span>
      <PersonaGroup people={personaAgents} label={'Agents'} onSelect={(e) => { setTalking(e.person.id); log(`${e.person.name} opened`) }} />
    </div>
  )
}
