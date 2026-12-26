// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MaskedInput } from '@registry/solid/masked-input'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = createSignal('')
  return (
    <div class="demo-scene scene-field">
      <b>Date of birth</b>
      <MaskedInput value={typed()} preset={'date'} label={'Date of birth'} onValueChange={(e) => { setTyped(e.value); log(`${e.value}`) }} />
      <span class="scene-hint">Day first.</span>
    </div>
  )
}
