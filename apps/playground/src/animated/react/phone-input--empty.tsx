/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { PhoneInput } from '@registry/react/phone-input'
import { useLog } from '../../components/react/log'

export function Example() {
  const log = useLog()
  const [phone, setPhone] = useState('')
  return (
    <div className="demo-scene scene-field">
      <b>Reservation phone</b>
      <PhoneInput value={phone} country={'FR'} preferred={['MY', 'SG', 'GB', 'US']} label={'Mobile number'} onValueChange={(e) => { setPhone(e.value); log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`) }} />
      <span className="scene-hint">We only call if we’re running late.</span>
    </div>
  )
}
