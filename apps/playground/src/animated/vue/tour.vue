<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Tour from '@registry/vue/tour.vue'
import { useLog } from '../../components/vue/log'
import { tourSteps } from '../items'

const log = useLog()

</script>

<template>
  <Tour :steps="tourSteps" @finish="(e) => log(e.completed ? 'Tour finished' : 'Tour skipped')"><div class="tour-demo"><span class="tour-demo-logo">◆</span><span class="tour-demo-search">Search…</span><button class="tour-demo-new" type="button">+ New</button><span class="tour-demo-avatar" data-who="ada"></span><span class="tour-demo-grid"><i></i><i></i><i></i></span></div></Tour>
</template>
