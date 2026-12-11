<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PodcastPlayer from '@registry/svelte/podcast-player.svelte'
  import { useLog } from '../../components/svelte/log'
  import { demoTone, playerEpisodes } from '../items'

  const log = useLog()

</script>

<PodcastPlayer heading={'Listen'} subheading={'New episodes every Thursday.'} show={'Spring Loaded'} src={demoTone} episodes={playerEpisodes} onpick={(e) => log(`Episode ${e.id}`)} />
