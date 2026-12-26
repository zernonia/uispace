<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Company and team: Fieldnote, a research studio: a table of scattered notes that sorts itself into findings, three pieces of work told with photos, the numbers, the four people and one way to start a project.
import Navbar from '@registry/vue/navbar.vue'
import HeroNotes from '@registry/vue/hero-notes.vue'
import FeaturesAlternating from '@registry/vue/features-alternating.vue'
import StatsCounters from '@registry/vue/stats-counters.vue'
import TeamGrid from '@registry/vue/team-grid.vue'
import LogosCycle from '@registry/vue/logos-cycle.vue'
import ContactForm from '@registry/vue/contact-form.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import { clients, contact, findings, footer, nav, notes, numbers, team, work, theme } from '../template-content/company'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="company" data-us="" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Fieldnote'" :links="nav" :value="'about'" :cta="'Start a project'" /></div>
      <div data-slot="template-section"><HeroNotes :heading="'We go and ask'" :notes="notes" :findings="findings" :subheading="'Fieldnote sits with your users in their kitchens, clinics and depots, then turns four hundred notes into the three things you should build.'" :primary="'Start a project'" /></div>
      <div data-slot="template-section"><FeaturesAlternating :items="work" :heading="'What we found when we asked'" /></div>
      <div data-slot="template-section"><StatsCounters :items="numbers" :heading="'Twelve years of fieldwork'" :subtitle="'Small numbers on purpose: we take six projects a year.'" /></div>
      <div data-slot="template-section"><TeamGrid :title="'The whole studio'" :members="team" :subtitle="'No juniors on your project and nobody you won’t meet.'" /></div>
      <div data-slot="template-section"><LogosCycle :logos="clients" :heading="'Recent fieldwork for'" /></div>
      <div data-slot="template-section"><ContactForm :title="'Tell us what you’re trying to learn'" :subtitle="'A paragraph is plenty. Imogen reads every message herself.'" :details="contact" /></div>
      <div data-slot="template-section"><FooterColumns :brand="'Fieldnote'" :columns="footer" :tagline="'Research studio, London and anywhere with a train station.'" :legal="'© 2026 Fieldnote Research Ltd.'" :social="['LinkedIn', 'Instagram']" /></div>
    </main>
  </div>
</template>
