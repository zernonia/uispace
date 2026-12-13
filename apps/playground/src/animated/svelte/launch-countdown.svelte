<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LaunchCountdown from '@registry/svelte/launch-countdown.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boardPeople } from '../items'

  const log = useLog()

</script>

<LaunchCountdown heading={'uispace 1.0 lands soon'} subheading={'Be first to know.'} days={3} people={boardPeople} count={1280} onjoin={(e) => log(`Joined: ${e.email}`)} />
