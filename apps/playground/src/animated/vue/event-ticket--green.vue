<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import EventTicket from '@registry/vue/event-ticket.vue'
import { useLog } from '../../components/vue/log'

const log = useLog()

</script>

<template>
  <EventTicket :event="'Motion Summit 2026'" :date="'Sat 14 Nov · 18:30'" :venue="'LX Factory, Lisbon'" :seat="'Row F · 12'" :holder="'Ada Lovelace'" :code="'MS26-F12-8841'" :hue="160" @tear="(e) => log(`Tore ${e.code}`)" />
</template>
