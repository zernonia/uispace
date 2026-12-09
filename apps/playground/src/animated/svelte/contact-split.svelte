<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ContactSplit from '@registry/svelte/contact-split.svelte'
  import { useLog } from '../../components/svelte/log'
  import { contactWays } from '../items'

  const log = useLog()

</script>

<ContactSplit heading={'Talk to a human'} subheading={'Questions about licences, a bug in a block, or a talk invitation: we read everything.'} ways={contactWays} city={'Kuala Lumpur'} onsend={(e) => log(`Sent (${e.topic}) from ${e.email}`)} />
