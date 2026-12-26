<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import SeatPicker from '@registry/vue/seat-picker.vue'
import { useLog } from '../../components/vue/log'
import { cinemaRows, cinemaKinds, cinemaTaken, jazzRows, jazzKinds, jazzTaken } from '../items'

const log = useLog()

</script>

<template>
  <SeatPicker :heading="'Late set, 22:00'" :subheading="'Trio in the cellar. Doors at nine.'" :rows="jazzRows" :kinds="jazzKinds" :taken="jazzTaken" :currency="'EUR'" :stage="'Screen'" :cta="'Book these seats'" :max="4" :curve="0" @change="(e) => log(`${e.seats.join(', ') || 'None'}: €${e.total}`)" @book="(e) => log(`Booked ${e.seats.join(', ')}`)" />
</template>
