<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Ocean charity: Tidewater, saving reefs and beaches: a sea-blue page that opens on rolling ocean, impact numbers counting up, three steps, clean-ups to join, the team and a call to give over drifting jellyfish.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import StatsCounters from '@registry/vue/stats-counters.vue'
import FeaturesSteps from '@registry/vue/features-steps.vue'
import EventsList from '@registry/vue/events-list.vue'
import TeamGrid from '@registry/vue/team-grid.vue'
import CtaBanner from '@registry/vue/cta-banner.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import Ocean from '@registry-pro/vue/ocean.vue'
import Jellyfish from '@registry-pro/vue/jellyfish.vue'
import { cleanups, crew, footer, how, impact, nav, theme } from '../template-content/ocean-charity'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="ocean-charity" data-us-scheme="light" :style="theme">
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
      <div data-slot="template-section"><FooterNewsletter :brand="'Tidewater'" :tagline="'For the sea.'" :columns="footer" :note="'Registered charity in England and Wales'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" /></div>
    </main>
  </div>
</template>
