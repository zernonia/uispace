<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Orbit from '@registry/svelte/orbit.svelte'
  import { useLog } from '../../components/svelte/log'
  import { orbitTeam } from '../items'

  const log = useLog()

</script>

<Orbit items={orbitTeam} label={'The team'} onselect={(e) => log(`Say hello to ${e.item.label}`)}><span class="orbit-hub"><b>9</b><small>online now</small></span></Orbit>
