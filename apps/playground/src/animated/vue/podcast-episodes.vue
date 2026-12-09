<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PodcastEpisodes from '@registry/vue/podcast-episodes.vue'
import { useLog } from '../../components/vue/log'
import { episodes } from '../items'

const log = useLog()

</script>

<template>
  <PodcastEpisodes :show="'Spring Loaded · a podcast'" :heading="'Latest episodes'" :episodes="episodes" @play="(e) => log(`${e.playing ? 'Playing' : 'Paused'} ${e.id}`)" />
</template>
