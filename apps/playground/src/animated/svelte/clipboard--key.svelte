<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Clipboard from '@registry/svelte/clipboard.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<Clipboard value={'sk_live_7Q2K91XPv3'} oncopied={(e) => log('Key copied')} />
