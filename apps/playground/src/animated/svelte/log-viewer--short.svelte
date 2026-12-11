<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LogViewer from '@registry/svelte/log-viewer.svelte'
  import { logLines, moreLog } from '../items'

  let lines = $state(logLines.slice(0, 2))
</script>

<div data-slot="stack">
  <LogViewer lines={lines} heading={'deploy · api'} />
  <div data-slot="controls"><button type="button" onclick={() => (lines = moreLog(lines))}>Stream a line</button></div>
</div>
