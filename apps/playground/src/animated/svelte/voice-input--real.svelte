<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VoiceInput from '@registry/svelte/voice-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<VoiceInput placeholder={'Press the microphone and say something'} onstop={(e) => log(`${e.seconds}s: ${e.text || "nothing said"}`)} oncancel={(e) => log(`Cancelled`)} />
