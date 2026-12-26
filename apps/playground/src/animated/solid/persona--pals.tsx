// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { Persona } from '@registry/solid/persona'
import { useLog } from '../../components/solid/log'
import { nextPersona, personaPals, personaGlasses } from '../items'

export function Example() {
  const log = useLog()
  const [who, setWho] = createSignal('Tom Okafor')
  const [act, setAct] = createSignal('')
  const [mode, setMode] = createSignal('idle')
  return (
    <div class="demo-scene scene-persona">
      <div data-slot="stack">
        <Persona name={who()} size={208} variant={personaPals} traits={personaGlasses} onMoveEnd={(e) => { setAct(''); log(`That was a ${e.move}`) }} />
        <div data-slot="controls"><button type="button" onClick={() => setWho(nextPersona(who()))}>Someone else</button></div>
      </div>
    </div>
  )
}
