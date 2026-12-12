<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SketchCanvas from '@registry/svelte/sketch-canvas.svelte'
  import { sketchDoodle } from '../items'


</script>

<div class="demo-scene scene-board">
  <SketchCanvas strokes={sketchDoodle} />
</div>
