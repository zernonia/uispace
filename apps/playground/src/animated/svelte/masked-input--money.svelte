<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MaskedInput from '@registry/svelte/masked-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let typed = $state('1250')
</script>

<div class="demo-scene scene-field">
  <b>Monthly budget</b>
  <MaskedInput value={typed} preset={'money'} label={'Monthly budget'} currency={'EUR'} locale={'de-DE'} onvaluechange={(e) => { typed = e.value; log(`${e.raw || "Empty"}`) }} />
  <span class="scene-hint">Euros, written the German way.</span>
</div>
