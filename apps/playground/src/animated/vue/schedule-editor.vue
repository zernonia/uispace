<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ScheduleEditor from '@registry/vue/schedule-editor.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const rule = ref('0 9 * * 1-5')
</script>

<template>
  <div data-slot="stack">
    <ScheduleEditor :value="rule" :label="'Send the report'" :from="'2027-03-09T10:00'" @value-change="(e) => { rule = e.value; log(`${e.text}`) }" />
    <div data-slot="controls"><button type="button" @click="rule = '30 18 * * 5'">Read “30 18 * * 5”</button></div>
  </div>
</template>
