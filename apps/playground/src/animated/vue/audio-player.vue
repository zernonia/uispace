<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AudioPlayer from '@registry/vue/audio-player.vue'
import { useLog } from '../../components/vue/log'
import { demoTone } from '../items'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-track">
    <img class="scene-cover" alt="" src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=120&amp;h=120&amp;q=75" /><span class="scene-who"><b>Low Tide</b><small>Ines Moreau · Shoreline EP</small></span>
    <AudioPlayer :src="demoTone" :track="'Lofi tone'" @play-change="(e) => log(e.playing ? 'Playing' : 'Paused')" />
  </div>
</template>
