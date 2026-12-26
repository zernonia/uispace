<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import EventCalendar from '@registry/vue/event-calendar.vue'
import { useLog } from '../../components/vue/log'
import { studioWeek } from '../items'

const log = useLog()
const items = ref(studioWeek)
const span = ref('month')
</script>

<template>
  <EventCalendar :items="items" :period="span" :date="'2027-03-10'" :now="'2027-03-10T11:20'" :from="7" :to="21" @items-change="(e) => { items = e.items; log(`${e.change}: ${e.item.title || 'a new event'}, ${e.item.start.replace('T', ' ')}`) }" @period-change="(e) => { span = e.period; log(`Showing the ${e.period}`) }" />
</template>
