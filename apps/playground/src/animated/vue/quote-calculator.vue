<script setup lang="ts">
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import QuoteCalculator from '@registry/vue/quote-calculator.vue'
import { useLog } from '../../components/vue/log'
import { movingDay } from '../items'

const log = useLog()

</script>

<template>
  <QuoteCalculator :heading="'What will the move cost?'" :subheading="'Three questions and you know. The price we show is the price you pay.'" :fields="movingDay" :base="120" :base-label="'Two movers, one van'" :currency="'EUR'" :total-label="'Moving day, all in'" :note="'Free to change until the day before.'" :cta="'Book this move'" @change="(e) => log(`€${e.total}`)" @send="(e) => log(`Booked for €${e.total}`)" />
</template>
