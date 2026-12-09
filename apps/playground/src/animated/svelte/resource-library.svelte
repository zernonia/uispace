<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ResourceLibrary from '@registry/svelte/resource-library.svelte'
  import { useLog } from '../../components/svelte/log'
  import { resources } from '../items'

  const log = useLog()

</script>

<ResourceLibrary heading={'Learn motion, one piece at a time'} subheading={'Guides, recorded workshops and starter templates from the team.'} resources={resources} onopen={(e) => log(`Opened ${e.id}`)} />
