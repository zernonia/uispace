<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import InputGroup from '@registry/svelte/input-group.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-field">
  <small class="scene-eyebrow">Canvas width</small>
  <InputGroup placeholder={'1200'} type={'number'} onvaluechange={(e) => log(`Width: ${e.value}px`)}>{#snippet suffix()}<span>px</span>{/snippet}</InputGroup>
  <p class="scene-hint">Between 320 and 3840 pixels.</p>
</div>
