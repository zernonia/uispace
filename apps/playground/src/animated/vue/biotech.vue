<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import StatsCounters from '@registry/vue/stats-counters.vue'
import FeaturesList from '@registry/vue/features-list.vue'
import TeamMembers from '@registry/vue/team-members.vue'
import CareersList from '@registry/vue/careers-list.vue'
import BlogFeatured from '@registry/vue/blog-featured.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import DnaHelix from '@registry-pro/vue/dna-helix.vue'
import Voronoi from '@registry-pro/vue/voronoi.vue'
import { footer, nav, news, numbers, people, programmes, roles, theme } from '../template-content/biotech'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="biotech" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Helixa'" :links="nav" :value="'science'" :cta="'For patients'" /></div>
      <div data-slot="template-section" data-backdrop="dna-helix">
        <DnaHelix :speed="0.5" />
        <HeroCentered :badge="'HLX-101 Phase 3 fully enrolled'" :title="'One treatment, for life'" :subtitle="'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.'" :primary="'Our pipeline'" :secondary="'Clinical trials'" />
      </div>
      <div data-slot="template-section"><StatsCounters :heading="'Where we are'" :subtitle="'As of December 2026.'" :items="numbers" /></div>
      <div data-slot="template-section"><FeaturesList :heading="'The pipeline'" :subheading="'Three programmes in the clinic, one platform behind them.'" :eyebrow="'Programmes'" :items="programmes" :button="'Read the science'" /></div>
      <div data-slot="template-section"><TeamMembers :heading="'Leadership'" :subheading="'Tap a card.'" :people="people" /></div>
      <div data-slot="template-section"><CareersList :heading="'Join Helixa'" :subheading="'Ninety-six people, one lab, a lot of hope.'" :jobs="roles" /></div>
      <div data-slot="template-section"><BlogFeatured :heading="'News'" :subheading="'From the lab and the clinic.'" :posts="news" /></div>
      <div data-slot="template-section" data-backdrop="voronoi">
        <Voronoi :speed="0.4" />
        <FooterColumns :brand="'Helixa'" :tagline="'Gene therapies for inherited disease.'" :columns="footer" :legal="'© 2026 Helixa Therapeutics Ltd.'" />
      </div>
    </main>
  </div>
</template>
