<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AudioPlayer from '@registry/vue/audio-player.vue'
import { useLog } from '../../components/vue/log'
import { demoTone } from '../items'

const log = useLog()

</script>

<template>
  <AudioPlayer :src="demoTone" :track="'Lofi tone'" @play-change="(e) => log(e.playing ? 'Playing' : 'Paused')" />
</template>
