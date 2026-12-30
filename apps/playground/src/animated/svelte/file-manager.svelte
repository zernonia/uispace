<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FileManager from '@registry/svelte/file-manager.svelte'
  import { useLog } from '../../components/svelte/log'
  import { fileNodes, pretendSend } from '../items'

  const log = useLog()

</script>

<FileManager heading={'Files'} subheading={'Your project, and anything you drop in.'} files={fileNodes} send={pretendSend} onupload={(e) => log(`Uploaded ${e.name}`)} onopen={(e) => log(`Opened ${e.path}`)} />
