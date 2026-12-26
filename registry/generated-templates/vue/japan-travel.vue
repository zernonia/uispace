<script setup lang="ts">
// Travel journeys: Kumo, small-group journeys through Japan: a serif page that opens on a torii gate at dusk, days told in alternating rows, departures with seats left, reviews, a contact half with a map and cherry blossom falling behind the footer.
import Navbar from './components/uispace/navbar.vue'
import HeroCentered from './components/uispace/hero-centered.vue'
import FeaturesAlternating from './components/uispace/features-alternating.vue'
import EventsList from './components/uispace/events-list.vue'
import ReviewsSummary from './components/uispace/reviews-summary.vue'
import ContactSplit from './components/uispace/contact-split.vue'
import FooterNewsletter from './components/uispace/footer-newsletter.vue'
import ToriiDusk from './components/uispace-pro/torii-dusk.vue'
import Sakura from './components/uispace/sakura.vue'
import { days, departures, footer, nav, reviews, ways, theme } from './content'
</script>

<template>
  <main data-template="japan-travel" data-us="" data-us-scheme="light" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Kumo'" :links="nav" :value="'journeys'" :cta="'Plan a journey'" /></div>
    <div data-slot="template-section" data-backdrop="torii-dusk">
      <ToriiDusk :speed="0.6" />
      <HeroCentered :title="'Japan, slowly, with people who live there'" :badge="'Spring 2027 departures open'" :subtitle="'Ten travellers, two guides, no coaches. Temples at dawn, the old post road on foot and nights in family-run ryokan.'" :primary="'See journeys'" :secondary="'Read the journal'" />
    </div>
    <div data-slot="template-section"><FeaturesAlternating :items="days" :heading="'A few of the days'" /></div>
    <div data-slot="template-section"><EventsList :heading="'Departures'" :events="departures" :subheading="'Small groups, so seats go. Private trips any time.'" /></div>
    <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'From our travellers'" /></div>
    <div data-slot="template-section"><ContactSplit :heading="'Plan with a guide'" :ways="ways" :subheading="'Tell us when and what you love. A guide in Kyoto writes back within a day.'" :topics="['A journey', 'Private trip', 'Press', 'Other']" :city="'Kyoto'" /></div>
    <div data-slot="template-section" data-backdrop="sakura">
      <Sakura />
      <FooterNewsletter :brand="'Kumo'" :columns="footer" :tagline="'Japan, slowly.'" :note="'Kyoto and London'" />
    </div>
  </main>
</template>
