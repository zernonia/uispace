<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AngleSlider from '@registry/svelte/angle-slider.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<AngleSlider value={90} step={15} onvaluechange={(e) => log(`${e.value}°`)} />
