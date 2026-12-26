/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MaskedInput } from '@registry/react/masked-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = useState('')
  return (
    <div className="demo-scene scene-field">
      <b>Date of birth</b>
      <MaskedInput value={typed} preset={'date'} label={'Date of birth'} onValueChange={(e) => { setTyped(e.value); log(`${e.value}`) }} />
      <span className="scene-hint">Day first.</span>
    </div>
  )
}
