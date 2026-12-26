<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import WaveformTrimmer from '@registry/vue/waveform-trimmer.vue'
import { useLog } from '../../components/vue/log'
import { harbourTune } from '../items'

const log = useLog()

</script>

<template>
  <WaveformTrimmer :src="harbourTune" :name="'Harbour, take 3'" :start="1.6" :end="4.8" @change="(e) => log(`${e.cut ? 'Cut' : 'Keep'} ${e.start.toFixed(1)} to ${e.end.toFixed(1)}`)" @save="(e) => log(`${e.name}, ${Math.round(e.file.size / 1024)} KB`)" />
</template>
