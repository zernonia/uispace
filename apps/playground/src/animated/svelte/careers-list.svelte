<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CareersList from '@registry/svelte/careers-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { jobs } from '../items'

  const log = useLog()

</script>

<CareersList heading={'Build the motion layer of the web'} subheading={'We are a small, remote-first team. Every role ships to production in the first week.'} jobs={jobs} onapply={(e) => log(`Apply: ${e.id}`)} />
