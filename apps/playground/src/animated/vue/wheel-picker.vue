<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import WheelPicker from '@registry/vue/wheel-picker.vue'
import { useLog } from '../../components/vue/log'
import { wakeColumns } from '../items'

const log = useLog()
const time = ref(['06', '45', 'AM'])
</script>

<template>
  <div class="demo-scene scene-wheel">
    <span class="scene-who"><b>Wake up</b><small>Weekdays, before the kettle</small></span>
    <div data-slot="stack">
      <WheelPicker :columns="wakeColumns" :value="time" :label="'Wake-up time'" @value-change="(e) => { time = e.value; log(`Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`) }" />
      <div data-slot="controls"><button type="button" @click="time = time[0] === '09' ? ['06', '45', 'AM'] : ['09', '30', 'AM']">Sleep in</button></div>
    </div>
  </div>
</template>
