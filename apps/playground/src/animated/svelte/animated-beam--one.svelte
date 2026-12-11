<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AnimatedBeam from '@registry/svelte/animated-beam.svelte'
  import { beamFrom, beamTo } from '../items'


</script>

<AnimatedBeam from={beamFrom.slice(0, 1)} to={beamTo} hub={'core'} />
