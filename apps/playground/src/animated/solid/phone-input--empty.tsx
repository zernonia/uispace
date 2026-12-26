// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PhoneInput } from '@registry/solid/phone-input'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [phone, setPhone] = createSignal('')
  return (
    <div class="demo-scene scene-field">
      <b>Reservation phone</b>
      <PhoneInput value={phone()} country={'FR'} preferred={['MY', 'SG', 'GB', 'US']} label={'Mobile number'} onValueChange={(e) => { setPhone(e.value); log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`) }} />
      <span class="scene-hint">We only call if we’re running late.</span>
    </div>
  )
}
