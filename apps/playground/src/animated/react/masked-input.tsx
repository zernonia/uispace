/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MaskedInput } from '@registry/react/masked-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = useState('4242 4242 42')
  return (
    <div className="demo-scene scene-field">
      <b>Card number</b>
      <MaskedInput value={typed} preset={'card'} label={'Card number'} onValueChange={(e) => { setTyped(e.value); log(`${e.raw.length} digits${e.complete ? ", complete" : ""}`) }} />
      <span className="scene-hint">Type or paste it any way you like. Edit the middle: the caret stays put.</span>
    </div>
  )
}
