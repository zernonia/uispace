// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { PhoneInput } from '@registry/solid/phone-input'
import { useLog } from '../../components/solid/log'

export function Example() {
  const log = useLog()
  const [phone, setPhone] = createSignal('+60123456789')
  return (
    <div class="demo-scene scene-field">
      <b>Mobile number</b>
      <PhoneInput value={phone()} country={'MY'} preferred={['MY', 'SG', 'GB', 'US']} label={'Mobile number'} onValueChange={(e) => { setPhone(e.value); log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`) }} />
      <span class="scene-hint">Try pasting +44 7700 900123: the country follows.</span>
    </div>
  )
}
