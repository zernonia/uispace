<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SlideToConfirm from '@registry/vue/slide-to-confirm.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene ">
    <span class="scene-who"><b>Iceland, 2024</b><small>214 photos, 3.1 GB</small></span>
    <SlideToConfirm :label="'Hold to delete 214 photos'" :done-label="'Deleted'" :mode="'hold'" :tone="'danger'" @confirm="(e) => log(`Deleted`)" />
  </div>
</template>
