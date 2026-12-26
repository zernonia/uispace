<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import VoiceInput from '@registry/vue/voice-input.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <VoiceInput :sample="'Remind me to water the plants on Friday, and ask Kenji whether the greenhouse key is still under the blue pot.'" :placeholder="'Press the microphone and talk'" @stop="(e) => log(`${e.seconds}s: ${e.text || 'nothing said'}`)" @cancel="(e) => log(`Cancelled`)" />
</template>
