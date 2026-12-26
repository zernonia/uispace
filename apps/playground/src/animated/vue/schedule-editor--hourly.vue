<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import ScheduleEditor from '@registry/vue/schedule-editor.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()
const rule = ref('15 * * * *')
</script>

<template>
  <ScheduleEditor :value="rule" :label="'Send the report'" :from="'2027-03-09T10:00'" @value-change="(e) => { rule = e.value; log(`${e.text}`) }" />
</template>
