<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhoneInput from '@registry/svelte/phone-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let phone = $state('')
</script>

<div class="demo-scene scene-field">
  <b>Reservation phone</b>
  <PhoneInput value={phone} country={'FR'} preferred={['MY', 'SG', 'GB', 'US']} label={'Mobile number'} onvaluechange={(e) => { phone = e.value; log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`) }} />
  <span class="scene-hint">We only call if we’re running late.</span>
</div>
