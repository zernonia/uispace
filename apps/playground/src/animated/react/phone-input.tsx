/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PhoneInput } from '@registry/react/phone-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [phone, setPhone] = useState('+60123456789')
  return (
    <div className="demo-scene scene-field">
      <b>Mobile number</b>
      <PhoneInput value={phone} country={'MY'} preferred={['MY', 'SG', 'GB', 'US']} label={'Mobile number'} onValueChange={(e) => { setPhone(e.value); log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`) }} />
      <span className="scene-hint">Try pasting +44 7700 900123: the country follows.</span>
    </div>
  )
}
