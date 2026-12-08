<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AudioPlayer from '@registry/svelte/audio-player.svelte'
  import { useLog } from '../../components/svelte/log'
  import { demoTone } from '../items'

  const log = useLog()

</script>

<AudioPlayer src={demoTone} track={'Lofi tone'} onplaychange={(e) => log(e.playing ? 'Playing' : 'Paused')} />
