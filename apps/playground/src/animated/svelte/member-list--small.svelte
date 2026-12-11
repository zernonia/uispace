<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MemberList from '@registry/svelte/member-list.svelte'
  import { useLog } from '../../components/svelte/log'
  import { members } from '../items'

  const log = useLog()

</script>

<MemberList members={members.slice(0, 2)} onrolechange={(e) => log(`${e.id} is now ${e.role}`)} onremove={(e) => log(`Removed ${e.id}`)} />
