<script setup lang="ts">
// Ocean charity: Tidewater, saving reefs and beaches: a sea-blue page that opens on rolling ocean, impact numbers counting up, three steps, clean-ups to join, the team and a call to give over drifting jellyfish.
import Navbar from './components/uiverse/navbar.vue'
import HeroCentered from './components/uiverse/hero-centered.vue'
import StatsCounters from './components/uiverse/stats-counters.vue'
import FeaturesSteps from './components/uiverse/features-steps.vue'
import EventsList from './components/uiverse/events-list.vue'
import TeamGrid from './components/uiverse/team-grid.vue'
import CtaBanner from './components/uiverse/cta-banner.vue'
import FooterNewsletter from './components/uiverse/footer-newsletter.vue'
import Ocean from './components/uiverse-pro/ocean.vue'
import Jellyfish from './components/uiverse-pro/jellyfish.vue'
import { cleanups, crew, footer, how, impact, nav, theme } from './content'
</script>

<template>
  <main data-template="ocean-charity" data-uv-scheme="light" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Tidewater'" :links="nav" :value="'work'" :cta="'Donate'" /></div>
    <div data-slot="template-section" data-backdrop="ocean">
      <Ocean :speed="0.6" />
      <HeroCentered :badge="'1,840 tonnes of plastic out of the sea'" :title="'The ocean is worth the weekend'" :subtitle="'Tidewater cleans beaches, replants reefs and helps fishing towns protect their own water. Ninety-one pence of every pound goes to the sea.'" :primary="'Give monthly'" :secondary="'Join a clean-up'" />
    </div>
    <div data-slot="template-section"><StatsCounters :heading="'This year, together'" :subtitle="'Counted by volunteers, checked by scientists.'" :items="impact" /></div>
    <div data-slot="template-section"><FeaturesSteps :title="'How we work'" :subtitle="'Three things, every week, in nine countries.'" :items="how" /></div>
    <div data-slot="template-section"><EventsList :heading="'Join a clean-up'" :subheading="'Gloves, bags and tea provided.'" :events="cleanups" /></div>
    <div data-slot="template-section"><TeamGrid :title="'The crew'" :subtitle="'Twelve staff and twelve thousand volunteers.'" :members="crew" /></div>
    <div data-slot="template-section" data-backdrop="jellyfish">
      <Jellyfish />
      <CtaBanner :title="'Ten pounds a month replants a square metre of reef'" :subtitle="'Cancel any time. We send a photo of your reef every spring.'" :primary="'Give monthly'" :secondary="'Give once'" />
    </div>
    <div data-slot="template-section"><FooterNewsletter :brand="'Tidewater'" :tagline="'For the sea.'" :columns="footer" :note="'Registered charity in England and Wales'" /></div>
  </main>
</template>
