<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AngleSlider from '@registry/vue/angle-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>Wind direction</b><small>Blowing from the north-east</small></span>
    <AngleSlider :value="200" :step="5" @value-change="(e) => log(`${e.value}°`)" />
  </div>
</template>
