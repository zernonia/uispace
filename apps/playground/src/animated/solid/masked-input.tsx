// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MaskedInput } from '@registry/solid/masked-input'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = createSignal('4242 4242 42')
  return (
    <div class="demo-scene scene-field">
      <b>Card number</b>
      <MaskedInput value={typed()} preset={'card'} label={'Card number'} onValueChange={(e) => { setTyped(e.value); log(`${e.raw.length} digits${e.complete ? ", complete" : ""}`) }} />
      <span class="scene-hint">Type or paste it any way you like. Edit the middle: the caret stays put.</span>
    </div>
  )
}
