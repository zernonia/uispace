<script setup lang="ts">
// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
import NavbarMega from './components/uispace/navbar-mega.vue'
import HeroCentered from './components/uispace/hero-centered.vue'
import StatsCounters from './components/uispace/stats-counters.vue'
import FeaturesAlternating from './components/uispace/features-alternating.vue'
import EventsList from './components/uispace/events-list.vue'
import TestimonialsCarousel from './components/uispace/testimonials-carousel.vue'
import PricingCompare from './components/uispace/pricing-compare.vue'
import CtaCountdown from './components/uispace/cta-countdown.vue'
import FooterColumns from './components/uispace/footer-columns.vue'
import BlackHole from './components/uispace-pro/black-hole.vue'
import Starfield from './components/uispace/starfield.vue'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, theme } from './content'
</script>

<template>
  <main data-template="space-travel" data-us="" data-us-scheme="dark" :style="theme">
    <div data-slot="template-section"><NavbarMega :brand="'ORBITAL'" :menus="menus" :links="['Safety', 'Crew']" :cta="'Reserve a seat'" /></div>
    <div data-slot="template-section" data-backdrop="black-hole">
      <BlackHole :speed="0.6" />
      <HeroCentered :title="'The view is worth the training'" :badge="'Flight 31 boards in January'" :subtitle="'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.'" :primary="'Reserve a seat'" :secondary="'Watch flight 30'" />
    </div>
    <div data-slot="template-section"><StatsCounters :items="numbers" :heading="'Flown, and home safe'" :subtitle="'Every number since our first flight in 2024.'" /></div>
    <div data-slot="template-section"><FeaturesAlternating :items="journey" :heading="'Your flight, start to splashdown'" /></div>
    <div data-slot="template-section"><EventsList :heading="'Next launches'" :events="launches" :subheading="'Seats are released three months out. Some go fast.'" /></div>
    <div data-slot="template-section"><TestimonialsCarousel :items="voices" :heading="'From the window seat'" /></div>
    <div data-slot="template-section"><PricingCompare :title="'Choose your trip'" :plans="tiers" :rows="compare" /></div>
    <div data-slot="template-section" data-backdrop="starfield">
      <Starfield />
      <CtaCountdown :title="'Flight 31 lifts off in'" :until="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" :subtitle="'Watch it live from the pad, or from the window.'" :button="'Get a reminder'" />
    </div>
    <div data-slot="template-section"><FooterColumns :brand="'ORBITAL'" :columns="footer" :tagline="'Seats to space, with a window.'" :legal="'© 2026 Orbital Flight Co. Licensed by the FAA and ESA.'" /></div>
  </main>
</template>
