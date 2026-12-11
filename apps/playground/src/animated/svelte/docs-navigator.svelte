<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DocsNavigator from '@registry/svelte/docs-navigator.svelte'
  import { useLog } from '../../components/svelte/log'
  import { docGroups, docPages } from '../items'

  const log = useLog()

</script>

<DocsNavigator heading={'Documentation'} subheading={''} groups={docGroups} pages={docPages} onnavigate={(e) => log(`Page ${e.id}`)} />
