<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Timer from '@registry/vue/timer.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <div class="demo-scene scene-ring">
    <span class="scene-who"><b>🧘 Breathe</b><small>In for four, out for six</small></span>
    <Timer :duration="60" @complete="(e) => log(`${e.duration}s are up`)" />
  </div>
</template>
