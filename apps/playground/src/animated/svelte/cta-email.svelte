<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CtaEmail from '@registry/svelte/cta-email.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<CtaEmail title={'Be first to try uiverse Pro'} subtitle={'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'} onsubscribe={(e) => log(`Subscribed ${e.email}`)} />
