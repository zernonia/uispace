// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PersonaGroup } from '@registry/solid/persona-group'
import { useLog } from '../../components/solid/log'
import { roomPeople, nextSpeaker } from '../items'

export function Example() {
  const log = useLog()
  const [talking, setTalking] = createSignal('ines')
  return (
    <div class="demo-scene scene-room">
      <span class="scene-who"><b>Friday demo</b><small>8 people · 24:10</small></span>
      <div data-slot="stack">
        <PersonaGroup people={roomPeople} speaking={talking()} label={'On the call'} onSelect={(e) => { setTalking(e.person.id); log(`${e.person.name} has the floor`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setTalking(nextSpeaker(talking()))}>Next speaker</button><button type="button" onClick={() => setTalking('')}>Quiet</button></div>
      </div>
    </div>
  )
}
