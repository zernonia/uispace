<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ClipTimeline from '@registry/vue/clip-timeline.vue'
import { useLog } from '../../components/vue/log'
import { filmTracks, filmClips, voiceTracks, voiceClips } from '../items'

const log = useLog()

</script>

<template>
  <ClipTimeline :tracks="voiceTracks" :clips="voiceClips" :duration="20" :time="6" :label="'Episode 12'" @change="(e) => log(`${e.clips.length} clips`)" @select="(e) => log(e.clip ? e.clip.label : 'Nothing chosen')" />
</template>
