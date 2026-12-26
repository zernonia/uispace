<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ScrollBeam from '@registry/svelte/scroll-beam.svelte'
  import { useLog } from '../../components/svelte/log'
  import { beamStops } from '../items'

  const log = useLog()

</script>

<div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
  <ScrollBeam stops={beamStops} label={'From grape to glass'} onreach={(e) => log(`Reached stop ${e.index + 1}`)} />
</div>
