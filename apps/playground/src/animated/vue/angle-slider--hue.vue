<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AngleSlider from '@registry/vue/angle-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>Hue</b><small>200° is a clear blue</small></span>
    <AngleSlider :value="200" :step="5" @value-change="(e) => log(`${e.value}°`)" />
  </div>
</template>
