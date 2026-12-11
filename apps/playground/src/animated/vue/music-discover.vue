<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import MusicDiscover from '@registry/vue/music-discover.vue'
import { useLog } from '../../components/vue/log'
import { albums } from '../items'

const log = useLog()

</script>

<template>
  <MusicDiscover :heading="'Find your next album'" :subheading="'Right to keep, left to skip.'" :albums="albums" @keep="(e) => log(`Kept ${e.id}`)" />
</template>
