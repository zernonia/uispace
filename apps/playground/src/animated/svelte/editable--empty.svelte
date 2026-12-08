<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Editable from '@registry/svelte/editable.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-field">
  <small class="scene-eyebrow">Project name</small>
  <Editable value={''} placeholder={'Name this board'} onvaluechange={(e) => log(`Renamed to “${e.value}”`)} />
  <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
</div>
