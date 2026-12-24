<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ToggleGroup from '@registry/svelte/toggle-group.svelte'
  import { useLog } from '../../components/svelte/log'
  import { alignOptions, styleOptions } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-editor">
  <p class="scene-text">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p>
  <ToggleGroup items={styleOptions} value={['bold', 'italic']} multiple={true} onvaluechange={(e) => log(`Style: ${e.value.join(", ")}`)} />
</div>
