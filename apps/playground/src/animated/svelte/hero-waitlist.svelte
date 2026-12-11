<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroWaitlist from '@registry/svelte/hero-waitlist.svelte'
  import { useLog } from '../../components/svelte/log'
  import { waitlistFaces } from '../items'

  const log = useLog()

</script>

<HeroWaitlist heading={'Motion that ships to every framework'} subheading={'uiverse adds new blocks and templates every month. Join the list for early access and launch pricing.'} badge={'Templates are coming in January'} count={2418} avatars={waitlistFaces} onjoin={(e) => log(`Joined as #${e.position}`)} />
