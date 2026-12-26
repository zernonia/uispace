<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MaskedInput from '@registry/svelte/masked-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let typed = $state('k7qp-2m')
</script>

<div class="demo-scene scene-field">
  <b>Licence key</b>
  <MaskedInput value={typed} label={'Licence key'} mask={'****-****-****'} onvaluechange={(e) => { typed = e.value; log(`${e.value}${e.complete ? ", complete" : ""}`) }} />
  <span class="scene-hint">Letters turn to capitals on their own.</span>
</div>
