<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RatioSlider from '@registry/vue/ratio-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-coffee">
    <span class="scene-who"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span>
    <RatioSlider :value="92" :left-label="'Stocks'" :right-label="'Bonds'" @change="(e) => log(`${e.left}% / ${e.right}%`)" />
  </div>
</template>
