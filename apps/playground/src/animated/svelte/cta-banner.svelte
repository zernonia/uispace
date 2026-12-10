<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import CtaBanner from '@registry/svelte/cta-banner.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<CtaBanner title={'Ship motion you’re proud of'} subtitle={'Start with the open components today. Copy a block, change the words, ship it.'} primary={'Start building'} secondary={'Talk to us'} onaction={(e) => log(`Clicked ${e.action}`)} />
