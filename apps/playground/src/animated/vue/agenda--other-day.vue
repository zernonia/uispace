<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import Agenda from '@registry/vue/agenda.vue'
import { useLog } from '../../components/vue/log'
import { agendaEvents, agendaFriday } from '../items'

const log = useLog()

</script>

<template>
  <Agenda :events="agendaFriday" :day="'Friday, 13 March'" :from="8" :to="17" @select="(e) => log(`Selected ${e.id}`)" />
</template>
