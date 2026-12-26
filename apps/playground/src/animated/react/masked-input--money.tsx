/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { MaskedInput } from '@registry/react/masked-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [typed, setTyped] = useState('1250')
  return (
    <div className="demo-scene scene-field">
      <b>Monthly budget</b>
      <MaskedInput value={typed} preset={'money'} label={'Monthly budget'} currency={'EUR'} locale={'de-DE'} onValueChange={(e) => { setTyped(e.value); log(`${e.raw || "Empty"}`) }} />
      <span className="scene-hint">Euros, written the German way.</span>
    </div>
  )
}
