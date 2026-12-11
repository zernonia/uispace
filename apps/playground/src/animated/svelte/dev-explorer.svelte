<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DevExplorer from '@registry/svelte/dev-explorer.svelte'
  import { useLog } from '../../components/svelte/log'
  import { fileNodes, fileContents } from '../items'

  const log = useLog()

</script>

<DevExplorer heading={'Browse the source'} subheading={'Pick a file to read it.'} files={fileNodes} contents={fileContents} onselect={(e) => log(`Opened ${e.path}`)} />
