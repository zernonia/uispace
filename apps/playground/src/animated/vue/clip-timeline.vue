<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ClipTimeline from '@registry/vue/clip-timeline.vue'
import { useLog } from '../../components/vue/log'
import { filmTracks, filmClips } from '../items'

const log = useLog()

</script>

<template>
  <ClipTimeline :tracks="filmTracks" :clips="filmClips" :duration="18" :time="4.2" :label="'Iceland, rough cut'" @change="(e) => log(`${e.clips.length} clips`)" @select="(e) => log(e.clip ? e.clip.label : 'Nothing chosen')" />
</template>
