<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import EventTicket from '@registry/vue/event-ticket.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <EventTicket :event="'Night Bloom · Live'" :date="'Fri 4 Dec · 21:00'" :venue="'Coliseu, Porto'" :seat="'Floor · GA'" :holder="'Kofi Mensah'" :code="'NB-GA-2231'" :hue="25" @tear="(e) => log(`Tore ${e.code}`)" />
</template>
