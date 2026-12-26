// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { MaskedInput } from '@registry/solid/masked-input'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = createSignal('k7qp-2m')
  return (
    <div class="demo-scene scene-field">
      <b>Licence key</b>
      <MaskedInput value={typed()} label={'Licence key'} mask={'****-****-****'} onValueChange={(e) => { setTyped(e.value); log(`${e.value}${e.complete ? ", complete" : ""}`) }} />
      <span class="scene-hint">Letters turn to capitals on their own.</span>
    </div>
  )
}
