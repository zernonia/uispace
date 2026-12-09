<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import HeroApp from '@registry/svelte/hero-app.svelte'
  import { useLog } from '../../components/svelte/log'
  import { phoneScreens } from '../items'

  const log = useLog()

</script>

<HeroApp heading={'Your money, finally in one place'} subheading={'Every account, card and goal on one screen, with a nudge before a bill lands. Free for your first year.'} screens={phoneScreens} rating={'4.9 from 12,000 ratings'} onstore={(e) => log(`Opened the ${e.store} store`)} />
