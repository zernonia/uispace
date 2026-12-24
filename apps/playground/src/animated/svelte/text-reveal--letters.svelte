<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import TextReveal from '@registry/svelte/text-reveal.svelte'
  import { lines, nextLine } from '../items'

  let line = $state(lines[0])
</script>

<div class="demo-scene scene-hero scene-photo scene-photo-words">
  <small class="scene-eyebrow">Our manifesto</small>
  <div data-slot="stack">
    <TextReveal text={line} by={'letter'} />
    <div data-slot="controls"><button type="button" onclick={() => (line = nextLine(line))}>Next line</button></div>
  </div>
</div>
