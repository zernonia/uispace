// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MaskedInput } from '@registry/solid/masked-input'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = createSignal('1250')
  return (
    <div class="demo-scene scene-field">
      <b>Monthly budget</b>
      <MaskedInput value={typed()} preset={'money'} label={'Monthly budget'} currency={'EUR'} locale={'de-DE'} onValueChange={(e) => { setTyped(e.value); log(`${e.raw || "Empty"}`) }} />
      <span class="scene-hint">Euros, written the German way.</span>
    </div>
  )
}
