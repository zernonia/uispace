<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AngleSlider from '@registry/svelte/angle-slider.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-ring">
  <span class="scene-who"><b>Hue</b><small>200° is a clear blue</small></span>
  <AngleSlider value={200} step={5} onvaluechange={(e) => log(`${e.value}°`)} />
</div>
