<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import Masonry from '@registry/vue/masonry.vue'
import { useLog } from '../../components/vue/log'
import { tripWall, shuffled, wallOf, wallStart, wallMore } from '../items'

const log = useLog()
const seen = ref(wallStart)
</script>

<template>
  <div class="demo-scene scene-scroll scene-wall" role="region" aria-label="Scroll here" tabindex="0">
    <Masonry :items="seen" :column-width="140" :gap="10" :label="'Photographs'" @end-reached="(e) => { seen = wallMore(seen); log(`${e.count} photos, and more coming`) }" />
  </div>
</template>
