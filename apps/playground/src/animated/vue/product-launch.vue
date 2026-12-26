<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, opening on a week you can send meetings to and watch them move around your focus time, with the new screens, the details in a bento, early users, answers and one thing to do: leave your email.
import Navbar from '@registry/vue/navbar.vue'
import HeroCalendar from '@registry/vue/hero-calendar.vue'
import FeaturesShowcase from '@registry/vue/features-showcase.vue'
import BentoProduct from '@registry/vue/bento-product.vue'
import TestimonialsGrid from '@registry/vue/testimonials-grid.vue'
import FaqSplit from '@registry/vue/faq-split.vue'
import CtaCountdown from '@registry/vue/cta-countdown.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import { bento, faqs, footer, invites, nav, screens, testimonials, week, theme } from '../template-content/product-launch'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="product-launch" data-us="" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Halo'" :links="nav" :value="'whats-new'" :cta="'Get notified'" /></div>
      <div data-slot="template-section"><HeroCalendar :heading="'A calendar that protects your time'" :days="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']" :events="week" :subheading="'Mark the hours you need to think. Halo 2.0 moves meetings around them, and tells everyone why.'" :button="'Get notified'" :note="'One email, the minute it’s live. Free for everyone on Halo 1.'" :invites="invites" :invite="'Send it a meeting'" :hint="'Drag a meeting onto a focus block.'" :moved="'{title} moved to {when}. {who} knows why.'" /></div>
      <div data-slot="template-section"><FeaturesShowcase :title="'Three things your calendar never did'" :items="screens" :subtitle="'Pick one, or let it play.'" :interval="5000" /></div>
      <div data-slot="template-section"><BentoProduct :title="'Then it gets out of the way'" :cards="bento" /></div>
      <div data-slot="template-section"><TestimonialsGrid :title="'12,000 people had it early'" :items="testimonials" :subtitle="'What they told us after a month with the beta.'" /></div>
      <div data-slot="template-section"><FaqSplit :title="'Before launch day'" :items="faqs" :subtitle="'Anything else? hello@halo.app, and a person answers.'" /></div>
      <div data-slot="template-section"><CtaCountdown :title="'Halo 2.0 is out in'" :until="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" :subtitle="'Leave your email and be first through the door.'" :button="'Get notified'" /></div>
      <div data-slot="template-section"><FooterColumns :brand="'Halo'" :columns="footer" :tagline="'The calendar that protects your time.'" :legal="'© 2026 Halo Calendar Co.'" /></div>
    </main>
  </div>
</template>
