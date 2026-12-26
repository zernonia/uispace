<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import VoiceInput from '@registry/svelte/voice-input.svelte'
  import { useLog } from '../../components/svelte/log'

  const log = useLog()

</script>

<VoiceInput sample={'Remind me to water the plants on Friday, and ask Kenji whether the greenhouse key is still under the blue pot.'} placeholder={'Press the microphone and talk'} onstop={(e) => log(`${e.seconds}s: ${e.text || "nothing said"}`)} oncancel={(e) => log(`Cancelled`)} />
