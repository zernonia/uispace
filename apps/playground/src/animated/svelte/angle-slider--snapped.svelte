<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AngleSlider from '@registry/svelte/angle-slider.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-ring">
  <span class="scene-who"><b>Rotate</b><small>Snaps every 15°</small></span>
  <AngleSlider value={90} step={15} onvaluechange={(e) => log(`${e.value}°`)} />
</div>
