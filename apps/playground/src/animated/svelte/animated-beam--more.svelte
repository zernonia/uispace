<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AnimatedBeam from '@registry/svelte/animated-beam.svelte'
  import { beamFrom, beamTo, beamFromMore } from '../items'


</script>

<AnimatedBeam from={beamFromMore} to={beamTo} hub={'uispace'} />
