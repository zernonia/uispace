<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CollabDoc from '@registry/svelte/collab-doc.svelte'
  import { useLog } from '../../components/svelte/log'
  import { boardPeople, reactions, thread, docBody } from '../items'

  const log = useLog()

</script>

<CollabDoc heading={'Write together'} subheading={'Click the title to rename it.'} title={'Launch plan: uispace 1.0'} editors={boardPeople} reactions={reactions} comments={thread} body={docBody} onrename={(e) => log(`Renamed to ${e.title}`)} />
