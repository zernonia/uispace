<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WheelPicker from '@registry/vue/wheel-picker.vue'
import { useLog } from '../../components/vue/log'
import { wakeColumns, wakeColumns24 } from '../items'

const log = useLog()
const time = ref(['22', '48'])
</script>

<template>
  <div class="demo-scene scene-wheel">
    <span class="scene-who"><b>Night train</b><small>Leave the platform at</small></span>
    <WheelPicker :columns="wakeColumns24" :value="time" :label="'Departure'" @value-change="(e) => { time = e.value; log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`) }" />
  </div>
</template>
