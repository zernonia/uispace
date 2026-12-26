<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Orbit from '@registry/svelte/orbit.svelte'
  import { useLog } from '../../components/svelte/log'
  import { orbitTeam, orbitTools } from '../items'

  const log = useLog()

</script>

<Orbit items={orbitTools} label={'Works with'} rings={1} seconds={18} onselect={(e) => log(`Say hello to ${e.item.label}`)}><span class="orbit-hub"><b>6</b><small>apps linked</small></span></Orbit>
