<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import PodcastPlayer from '@registry/vue/podcast-player.vue'
import { useLog } from '../../components/vue/log'
import { demoTone, playerEpisodes } from '../items'

const log = useLog()

</script>

<template>
  <PodcastPlayer :heading="'Listen'" :subheading="'New episodes every Thursday.'" :show="'Spring Loaded'" :src="demoTone" :episodes="playerEpisodes" @pick="(e) => log(`Episode ${e.id}`)" />
</template>
