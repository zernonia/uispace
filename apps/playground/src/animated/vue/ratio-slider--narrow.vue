<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import RatioSlider from '@registry/vue/ratio-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-coffee scene-funds">
    <span class="scene-who"><b>Your portfolio</b><small>How it is split today</small></span>
    <RatioSlider :value="92" :left-label="'Stocks'" :right-label="'Bonds'" @change="(e) => log(`${e.left}% / ${e.right}%`)" />
  </div>
</template>
