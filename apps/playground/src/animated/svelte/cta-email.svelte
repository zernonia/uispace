<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CtaEmail from '@registry/svelte/cta-email.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<CtaEmail title={'Be first to see new blocks'} subtitle={'New components and blocks every month. No spam, unsubscribe any time.'} onsubscribe={(e) => log(`Subscribed ${e.email}`)} />
