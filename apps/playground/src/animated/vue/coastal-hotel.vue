<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import FeaturesAlternating from '@registry/vue/features-alternating.vue'
import EventsList from '@registry/vue/events-list.vue'
import ReviewsSummary from '@registry/vue/reviews-summary.vue'
import ContactSplit from '@registry/vue/contact-split.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import Lighthouse from '@registry-pro/vue/lighthouse.vue'
import WaveLines from '@registry/vue/wave-lines.vue'
import { footer, nav, reviews, rooms, stays, ways, theme } from '../template-content/coastal-hotel'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="coastal-hotel" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Beacon House'" :links="nav" :value="'rooms'" :cta="'Book a stay'" /></div>
      <div data-slot="template-section" data-backdrop="lighthouse">
        <Lighthouse :speed="0.5" />
        <HeroCentered :badge="'Storm season, from £180 a night'" :title="'Sleep where the keepers slept'" :subtitle="'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.'" :primary="'Book a stay'" :secondary="'See the rooms'" />
      </div>
      <div data-slot="template-section"><FeaturesAlternating :heading="'Rooms and the long table'" :items="rooms" /></div>
      <div data-slot="template-section"><EventsList :heading="'Stays to book'" :subheading="'Small, seasonal and slightly wild.'" :events="stays" /></div>
      <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'From the guest book'" /></div>
      <div data-slot="template-section"><ContactSplit :heading="'Ask us anything'" :subheading="'Dogs, dietary needs, the road in: we reply the same day.'" :ways="ways" :city="'Penwith'" :topics="['A stay', 'Dinner', 'Exclusive hire', 'Something else']" /></div>
      <div data-slot="template-section" data-backdrop="wave-lines">
        <WaveLines />
        <FooterNewsletter :brand="'Beacon House'" :tagline="'Six rooms by the light.'" :columns="footer" :note="'Penwith Point, Cornwall'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" />
      </div>
    </main>
  </div>
</template>
