<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import AngleSlider from '@registry/vue/angle-slider.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <AngleSlider :value="90" :step="15" @value-change="(e) => log(`${e.value}°`)" />
</template>
