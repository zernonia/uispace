<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import HeroBooking from '@registry/vue/hero-booking.vue'
import { useLog } from '../../components/vue/log'
import { surfPhoto, surfChoices, surfDays } from '../items'

const log = useLog()

</script>

<template>
  <HeroBooking :heading="'Stand up on your first morning'" :subheading="'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'" :image="surfPhoto" :alt="'Three surfers riding the same small green wave'" :ink="'dark'" :note="'4.9 from 1,280 first-timers'" :choices="surfChoices" :choices-label="'Who’s surfing?'" :days="surfDays" :days-label="'Which morning?'" :currency="'EUR'" :done="'{what}, {when}. We’re holding your board.'" @book="(e) => log(`Booked ${e.choice} on ${e.day}`)" />
</template>
