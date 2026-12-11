<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import VideoPlayer from '@registry/vue/video-player.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <VideoPlayer :caption="'Dock magnify, 30 seconds'" :duration="30" @play-change="(e) => log(e.playing ? 'Playing' : 'Paused')" />
</template>
