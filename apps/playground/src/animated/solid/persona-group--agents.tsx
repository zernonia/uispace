// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PersonaGroup } from '@registry/solid/persona-group'
import { useLog } from '../../components/solid/log'
import { roomPeople, nextSpeaker, personaAgents } from '../items'

export function Example() {
  const log = useLog()
  const [talking, setTalking] = createSignal('ines')
  return (
    <div class="demo-scene scene-room">
      <span class="scene-who"><b>Launch report</b><small>4 agents · 2 working</small></span>
      <PersonaGroup people={personaAgents} label={'Agents'} onSelect={(e) => { setTalking(e.person.id); log(`${e.person.name} opened`) }} />
    </div>
  )
}
