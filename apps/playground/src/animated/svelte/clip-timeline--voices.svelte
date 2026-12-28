<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ClipTimeline from '@registry/svelte/clip-timeline.svelte'
  import { useLog } from '../../components/svelte/log'
  import { filmTracks, filmClips, voiceTracks, voiceClips } from '../items'

  const log = useLog()

</script>

<ClipTimeline tracks={voiceTracks} clips={voiceClips} duration={20} time={6} label={'Episode 12'} onchange={(e) => log(`${e.clips.length} clips`)} onselect={(e) => log(e.clip ? e.clip.label : 'Nothing chosen')} />
