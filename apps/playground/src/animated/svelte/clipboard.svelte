<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Clipboard from '@registry/svelte/clipboard.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<Clipboard value={'pnpm add @uiverse/react'} oncopied={(e) => log(`Copied “${e.value}”`)} />
