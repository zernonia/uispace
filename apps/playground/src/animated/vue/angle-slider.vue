<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AngleSlider from '@registry/vue/angle-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <AngleSlider :value="45" :step="1" @value-change="(e) => log(`${e.value}°`)" />
</template>
