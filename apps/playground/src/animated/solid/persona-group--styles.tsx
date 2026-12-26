// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PersonaGroup } from '@registry/solid/persona-group'
import { useLog } from '../../components/solid/log'
import { roomPeople, nextSpeaker, personaStyles } from '../items'

export function Example() {
  const log = useLog()
  const [talking, setTalking] = createSignal('ines')
  return (
    <div class="demo-scene scene-room">
      <span class="scene-who"><b>Kenji, thirteen ways</b><small>Point at one</small></span>
      <PersonaGroup people={personaStyles} label={'Styles'} onSelect={(e) => { setTalking(e.person.id); log(`${e.person.label}`) }} />
    </div>
  )
}
