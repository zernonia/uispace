<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import StreamingMessage from '@registry/svelte/streaming-message.svelte'
  import { useLog } from '../../components/svelte/log'
  import { streamAnswers } from '../items'

  const log = useLog()
  let at = $state(0)
</script>

<div class="demo-scene scene-chatlog">
  <p class="scene-ask">Which spring should I use for a drawer?</p>
  <StreamingMessage answers={streamAnswers} index={at} writeIn={false} onretry={(e) => { at = at === 1 ? 0 : 1; log(`Trying again`) }} onrate={(e) => log(`${e.value ? "Rated " + e.value : "Rating removed"}`)} onanswerchange={(e) => { at = e.index; log(`Answer ${e.index + 1}`) }} />
</div>
