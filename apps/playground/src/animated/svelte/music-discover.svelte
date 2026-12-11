<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import MusicDiscover from '@registry/svelte/music-discover.svelte'
  import { useLog } from '../../components/svelte/log'
  import { albums } from '../items'

  const log = useLog()

</script>

<MusicDiscover heading={'Find your next album'} subheading={'Right to keep, left to skip.'} albums={albums} onkeep={(e) => log(`Kept ${e.id}`)} />
