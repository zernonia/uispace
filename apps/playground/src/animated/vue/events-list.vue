<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import EventsList from '@registry/vue/events-list.vue'
import { useLog } from '../../components/vue/log'
import { upcomingEvents } from '../items'

const log = useLog()

</script>

<template>
  <EventsList :heading="'Come and say hello'" :subheading="'Workshops, office hours and meetups, online and in a city near you.'" :events="upcomingEvents" @rsvp="(e) => log(`${e.going ? 'Going to' : 'Not going to'} ${e.id}`)" />
</template>
