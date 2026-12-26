<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WheelPicker from '@registry/vue/wheel-picker.vue'
import { useLog } from '../../components/vue/log'
import { wakeColumns, tripColumns } from '../items'

const log = useLog()
const time = ref(['saturday', 'dinner'])
</script>

<template>
  <div class="demo-scene scene-wheel">
    <span class="scene-who"><b>Book a table</b><small>We hold it for fifteen minutes</small></span>
    <WheelPicker :columns="tripColumns" :value="time" :label="'Booking'" @value-change="(e) => { time = e.value; log(`${e.value[0]}, ${e.value[1]}`) }" />
  </div>
</template>
