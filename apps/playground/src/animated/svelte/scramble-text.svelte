<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ScrambleText from '@registry/svelte/scramble-text.svelte'
  import { lines, nextLine } from '../items'

  let line = $state(lines[1])
</script>

<div class="demo-scene scene-hero scene-departures">
  <small class="scene-eyebrow">Now boarding</small>
  <div data-slot="stack">
    <ScrambleText text={line} />
    <div data-slot="controls"><button type="button" onclick={() => (line = nextLine(line))}>Next line</button></div>
  </div>
</div>
