<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import ExpandingCard from '@registry/vue/expanding-card.vue'
import { useLog } from '../../components/vue/log'
import { dayTrips, mapTrips } from '../items'

const log = useLog()

</script>

<template>
  <ExpandingCard :items="mapTrips" :label="'Day trips'" @open-change="(e) => log(`${e.open ? 'Opened' : 'Closed'} ${e.item.title}`)"><template #detail="{ item: item }"><p>{{ item.text }}</p><p>Leaves from Halden at 7:40, back by six. Bring a jumper.</p><button type="button" data-slot="button" data-variant="solid">Save a seat</button></template></ExpandingCard>
</template>
