<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ClipTimeline from '@registry/svelte/clip-timeline.svelte'
  import { useLog } from '../../components/svelte/log'
  import { filmTracks, filmClips } from '../items'

  const log = useLog()

</script>

<ClipTimeline tracks={filmTracks} clips={filmClips} duration={18} time={4.2} label={'Iceland, rough cut'} onchange={(e) => log(`${e.clips.length} clips`)} onselect={(e) => log(e.clip ? e.clip.label : 'Nothing chosen')} />
