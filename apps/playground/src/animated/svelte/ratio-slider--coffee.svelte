<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RatioSlider from '@registry/svelte/ratio-slider.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<div class="demo-scene scene-coffee">
  <span class="scene-who"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span>
  <RatioSlider value={30} leftLabel={'Espresso'} rightLabel={'Milk'} step={5} sound={true} onchange={(e) => log(`${e.left}% / ${e.right}%`)} />
</div>
