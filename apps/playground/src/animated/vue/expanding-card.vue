<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ExpandingCard from '@registry/vue/expanding-card.vue'
import { useLog } from '../../components/vue/log'
import { dayTrips } from '../items'

const log = useLog()

</script>

<template>
  <ExpandingCard :items="dayTrips" :label="'Day trips'" @open-change="(e) => log(`${e.open ? 'Opened' : 'Closed'} ${e.item.title}`)" />
</template>
