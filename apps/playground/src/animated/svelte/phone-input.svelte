<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PhoneInput from '@registry/svelte/phone-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let phone = $state('+60123456789')
</script>

<div class="demo-scene scene-field">
  <b>Mobile number</b>
  <PhoneInput value={phone} country={'MY'} preferred={['MY', 'SG', 'GB', 'US']} label={'Mobile number'} onvaluechange={(e) => { phone = e.value; log(`${e.value || "Empty"}${e.valid ? ", valid" : ""}`) }} />
  <span class="scene-hint">Try pasting +44 7700 900123: the country follows.</span>
</div>
