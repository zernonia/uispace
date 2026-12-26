<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { ref } from 'vue'
import EventCalendar from '@registry/vue/event-calendar.vue'
import { useLog } from '../../components/vue/log'
import { studioWeek, shiftDay } from '../items'

const log = useLog()
const items = ref(shiftDay)
const span = ref('day')
</script>

<template>
  <EventCalendar :items="items" :period="span" :date="'2027-03-10'" :now="'2027-03-10T09:40'" :from="5" :to="15" :step="30" @items-change="(e) => { items = e.items; log(`${e.change}: ${e.item.title || 'a new event'}, ${e.item.start.replace('T', ' ')}`) }" @period-change="(e) => { span = e.period; log(`Showing the ${e.period}`) }" />
</template>
