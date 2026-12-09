<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
import NavbarMega from '@registry/vue/navbar-mega.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import StatsCounters from '@registry/vue/stats-counters.vue'
import FeaturesAlternating from '@registry/vue/features-alternating.vue'
import EventsList from '@registry/vue/events-list.vue'
import TestimonialsCarousel from '@registry/vue/testimonials-carousel.vue'
import PricingCompare from '@registry/vue/pricing-compare.vue'
import CtaCountdown from '@registry/vue/cta-countdown.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import BlackHole from '@registry-pro/vue/black-hole.vue'
import Starfield from '@registry-pro/vue/starfield.vue'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, theme } from '../template-content/space-travel'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="space-travel" data-uv-scheme="dark" :style="theme">
      <div data-slot="template-section"><NavbarMega :brand="'ORBITAL'" :menus="menus" :links="['Safety', 'Crew']" :cta="'Reserve a seat'" /></div>
      <div data-slot="template-section" data-backdrop="black-hole">
        <BlackHole :speed="0.6" />
        <HeroCentered :badge="'Flight 31 boards in January'" :title="'The view is worth the training'" :subtitle="'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.'" :primary="'Reserve a seat'" :secondary="'Watch flight 30'" />
      </div>
      <div data-slot="template-section"><StatsCounters :heading="'Flown, and home safe'" :subtitle="'Every number since our first flight in 2024.'" :items="numbers" /></div>
      <div data-slot="template-section"><FeaturesAlternating :heading="'Your flight, start to splashdown'" :items="journey" /></div>
      <div data-slot="template-section"><EventsList :heading="'Next launches'" :subheading="'Seats are released three months out. Some go fast.'" :events="launches" /></div>
      <div data-slot="template-section"><TestimonialsCarousel :heading="'From the window seat'" :items="voices" /></div>
      <div data-slot="template-section"><PricingCompare :title="'Choose your trip'" :plans="tiers" :rows="compare" /></div>
      <div data-slot="template-section" data-backdrop="starfield">
        <Starfield />
        <CtaCountdown :title="'Flight 31 lifts off in'" :subtitle="'Watch it live from the pad, or from the window.'" :until="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" :button="'Get a reminder'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'ORBITAL'" :tagline="'Seats to space, with a window.'" :columns="footer" :legal="'© 2026 Orbital Flight Co. Licensed by the FAA and ESA.'" /></div>
    </main>
  </div>
</template>
