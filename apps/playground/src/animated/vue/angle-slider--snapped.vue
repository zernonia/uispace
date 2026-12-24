<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AngleSlider from '@registry/vue/angle-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>Rotate</b><small>Snaps every 15°</small></span>
    <AngleSlider :value="90" :step="15" @value-change="(e) => log(`${e.value}°`)" />
  </div>
</template>
