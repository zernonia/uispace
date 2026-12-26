<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SeatPicker from '@registry/vue/seat-picker.vue'
import { useLog } from '../../components/vue/log'
import { cinemaRows, cinemaKinds, cinemaTaken } from '../items'

const log = useLog()

</script>

<template>
  <SeatPicker :heading="'Saturday, 20:30'" :subheading="'The Lighthouse Keeper, screen two. Subtitled.'" :rows="cinemaRows" :kinds="cinemaKinds" :taken="cinemaTaken" :currency="'EUR'" :stage="'Screen'" :cta="'Book these seats'" @change="(e) => log(`${e.seats.join(', ') || 'None'}: €${e.total}`)" @book="(e) => log(`Booked ${e.seats.join(', ')}`)" />
</template>
