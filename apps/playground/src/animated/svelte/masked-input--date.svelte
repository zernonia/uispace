<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MaskedInput from '@registry/svelte/masked-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let typed = $state('')
</script>

<div class="demo-scene scene-field">
  <b>Date of birth</b>
  <MaskedInput value={typed} preset={'date'} label={'Date of birth'} onvaluechange={(e) => { typed = e.value; log(`${e.value}`) }} />
  <span class="scene-hint">Day first.</span>
</div>
