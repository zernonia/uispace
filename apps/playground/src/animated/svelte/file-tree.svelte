<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FileTree from '@registry/svelte/file-tree.svelte'
  import { useLog } from '../../components/svelte/log'
  import { fileNodes } from '../items'

  const log = useLog()

</script>

<FileTree items={fileNodes} onselect={(e) => log(`Opened ${e.path}`)} />
