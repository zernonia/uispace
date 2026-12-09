<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import InboxSplit from '@registry/svelte/inbox-split.svelte'
  import { useLog } from '../../components/svelte/log'
  import { mails } from '../items'

  const log = useLog()

</script>

<InboxSplit mails={mails} onarchive={(e) => log(`Archived ${e.id}`)} onreply={(e) => log(`Reply to ${e.id}`)} />
