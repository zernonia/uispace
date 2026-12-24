<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Clipboard from '@registry/svelte/clipboard.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-field">
  <small class="scene-eyebrow">Share</small><b>Send this page to a friend</b>
  <Clipboard value={'https://uispace.dev'} oncopied={(e) => log(`Copied “${e.value}”`)} />
  <p class="scene-hint">Anyone with the link can open it.</p>
</div>
