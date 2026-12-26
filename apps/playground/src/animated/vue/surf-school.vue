<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Surf school: Swell, a surf school in Portugal: a full-width photo you can book from, with the level, the morning and its waves, then the first lesson hour by hour in photos, reviews, coaches, camps, honest answers and a sign-off over drawn waves.
import Navbar from '@registry/vue/navbar.vue'
import HeroBooking from '@registry/vue/hero-booking.vue'
import FeaturesAlternating from '@registry/vue/features-alternating.vue'
import TestimonialsGrid from '@registry/vue/testimonials-grid.vue'
import TeamGrid from '@registry/vue/team-grid.vue'
import EventsList from '@registry/vue/events-list.vue'
import FaqSplit from '@registry/vue/faq-split.vue'
import CtaBanner from '@registry/vue/cta-banner.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import WaveLines from '@registry/vue/wave-lines.vue'
import { camps, coaches, faqs, footer, hero, levels, morning, mornings, nav, reviews, theme } from '../template-content/surf-school'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="surf-school" data-us="" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Swell'" :links="nav" :value="'lessons'" :cta="'Book a lesson'" /></div>
      <div data-slot="template-section"><HeroBooking :heading="'Stand up on your first morning'" :image="hero" :choices="levels" :days="mornings" :subheading="'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'" :alt="'Three surfers riding the same small green wave'" :ink="'dark'" :note="'4.9 from 1,280 first-timers'" :choices-label="'Who’s surfing?'" :days-label="'Which morning in January?'" :currency="'EUR'" :done="'{what}, {when}. We’re holding your board.'" /></div>
      <div data-slot="template-section"><FeaturesAlternating :items="morning" :heading="'Your first morning'" /></div>
      <div data-slot="template-section"><TestimonialsGrid :title="'Wet, happy people'" :items="reviews" :subtitle="'1,280 of them rated their first lesson. The average is 4.9.'" /></div>
      <div data-slot="template-section"><TeamGrid :title="'Who’ll be in the water with you'" :members="coaches" :subtitle="'The same four faces, all season.'" /></div>
      <div data-slot="template-section"><EventsList :heading="'Stay a bit longer'" :events="camps" :subheading="'Camps for when one morning wasn’t enough.'" :button="'Save my place'" :joined="'Place saved'" /></div>
      <div data-slot="template-section"><FaqSplit :title="'What everyone asks'" :items="faqs" :subtitle="'Or call Rita on +351 261 555 018. She likes talking about waves.'" /></div>
      <div data-slot="template-section" data-backdrop="wave-lines">
        <WaveLines />
        <CtaBanner :title="'Saturday looks good. Three places left.'" :subtitle="'Didn’t stand up? Your next lesson is free.'" :primary="'Book a lesson'" :secondary="'Ask a coach'" />
      </div>
      <div data-slot="template-section"><FooterNewsletter :brand="'Swell'" :columns="footer" :tagline="'Surf lessons in Ericeira.'" :note="'Ericeira, Portugal'" :heading="'The Friday forecast'" :text="'Which mornings are good for beginners this week, from a coach who checked.'" :placeholder="'you@example.com'" /></div>
    </main>
  </div>
</template>
