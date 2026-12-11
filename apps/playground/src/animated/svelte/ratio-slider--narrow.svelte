<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RatioSlider from '@registry/svelte/ratio-slider.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<RatioSlider value={92} leftLabel={'Stocks'} rightLabel={'Bonds'} onchange={(e) => log(`${e.left}% / ${e.right}%`)} />
