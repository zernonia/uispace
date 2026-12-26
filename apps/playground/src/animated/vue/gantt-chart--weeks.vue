<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import GanttChart from '@registry/vue/gantt-chart.vue'
import { useLog } from '../../components/vue/log'
import { kioskPlan } from '../items'

const log = useLog()
const tasks = ref(kioskPlan)
</script>

<template>
  <div data-slot="stack">
    <GanttChart :tasks="tasks" :label="'Ferry kiosk'" :today="'2027-03-10'" :scale="'week'" @tasks-change="(e) => { tasks = e.tasks; log(`${e.task.label}: ${e.change}${e.moved.length ? `, ${e.moved.length} moved along` : ''}`) }" @pick="(e) => log(`${e.task.label}`)" />
    <div data-slot="controls"><button type="button" @click="tasks = kioskPlan">Start over</button></div>
  </div>
</template>
