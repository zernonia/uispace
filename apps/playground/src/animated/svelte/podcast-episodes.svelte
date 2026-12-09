<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PodcastEpisodes from '@registry/svelte/podcast-episodes.svelte'
  import { useLog } from '../../components/svelte/log'
  import { episodes } from '../items'

  const log = useLog()

</script>

<PodcastEpisodes show={'Spring Loaded · a podcast'} heading={'Latest episodes'} episodes={episodes} onplay={(e) => log(`${e.playing ? "Playing" : "Paused"} ${e.id}`)} />
