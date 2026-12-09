<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import { useLog } from '../../components/svelte/log'
  import { newsletterColumns } from '../items'

  const log = useLog()

</script>

<FooterNewsletter brand={'uiverse'} tagline={'Motion-first components for every framework.'} columns={newsletterColumns} note={'Made in Kuala Lumpur'} onsubscribe={(e) => log(`Subscribed ${e.email}`)} onnavigate={(e) => log(`Go to ${e.label}`)} />
