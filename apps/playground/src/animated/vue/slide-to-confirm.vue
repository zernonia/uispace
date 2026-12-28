<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SlideToConfirm from '@registry/vue/slide-to-confirm.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-pay">
    <span class="scene-who"><b>Ferry, two bikes</b><small>Saturday, 12:15 from Halden</small></span><strong class="scene-sum">€38.00</strong>
    <SlideToConfirm :label="'Slide to pay'" :done-label="'Paid. See you on board'" @confirm="(e) => log(`Paid €38.00`)" />
  </div>
</template>
