/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MaskedInput } from '@registry/react/masked-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = useState('k7qp-2m')
  return (
    <div className="demo-scene scene-field">
      <b>Licence key</b>
      <MaskedInput value={typed} label={'Licence key'} mask={'****-****-****'} onValueChange={(e) => { setTyped(e.value); log(`${e.value}${e.complete ? ", complete" : ""}`) }} />
      <span className="scene-hint">Letters turn to capitals on their own.</span>
    </div>
  )
}
