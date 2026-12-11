<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Agenda from '@registry/vue/agenda.vue'
import { useLog } from '../../components/vue/log'
import { agendaEvents } from '../items'

const log = useLog()

</script>

<template>
  <Agenda :events="agendaEvents" :day="'Thursday, 12 March'" :from="8" :to="13" :now="'10:40'" @select="(e) => log(`Selected ${e.id}`)" />
</template>
