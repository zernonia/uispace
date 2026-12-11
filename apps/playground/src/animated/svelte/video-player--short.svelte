<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VideoPlayer from '@registry/svelte/video-player.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<VideoPlayer caption={'Dock magnify, 30 seconds'} duration={30} onplaychange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
