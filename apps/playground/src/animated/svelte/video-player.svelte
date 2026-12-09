<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VideoPlayer from '@registry/svelte/video-player.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<VideoPlayer caption={'Springs, explained in 90 seconds'} onplaychange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
