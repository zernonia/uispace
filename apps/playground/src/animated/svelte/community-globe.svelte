<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CommunityGlobe from '@registry/svelte/community-globe.svelte'
  import { useLog } from '../../components/svelte/log'
  import { worldAtlas, communityMembers } from '../items'

  const log = useLog()

</script>

<CommunityGlobe heading={'Our community'} subheading={'Members everywhere, and who is up right now.'} geo={worldAtlas} members={communityMembers} onselect={(e) => log(`Facing ${e.id}`)} />
