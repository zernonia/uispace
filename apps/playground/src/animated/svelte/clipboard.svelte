<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Clipboard from '@registry/svelte/clipboard.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-field">
  <small class="scene-eyebrow">Install</small><b>Add uispace to a React app</b>
  <Clipboard value={'pnpm add @uispace/react'} oncopied={(e) => log(`Copied “${e.value}”`)} />
  <p class="scene-hint">Then import the theme once in your entry file.</p>
</div>
