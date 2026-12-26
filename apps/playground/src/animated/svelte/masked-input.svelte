<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MaskedInput from '@registry/svelte/masked-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()
  let typed = $state('4242 4242 42')
</script>

<div class="demo-scene scene-field">
  <b>Card number</b>
  <MaskedInput value={typed} preset={'card'} label={'Card number'} onvaluechange={(e) => { typed = e.value; log(`${e.raw.length} digits${e.complete ? ", complete" : ""}`) }} />
  <span class="scene-hint">Type or paste it any way you like. Edit the middle: the caret stays put.</span>
</div>
