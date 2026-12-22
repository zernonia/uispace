<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Company and team: Fieldnote, a small research studio: an editorial about page in serif type and forest green, with the numbers that count up, the four people, the clients and a way to write to them.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import StatsCounters from '@registry/vue/stats-counters.vue'
import TeamGrid from '@registry/vue/team-grid.vue'
import LogosCycle from '@registry/vue/logos-cycle.vue'
import ContactForm from '@registry/vue/contact-form.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import { clients, contact, footer, nav, numbers, team, theme } from '../template-content/company'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="company" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Fieldnote'" :links="nav" :value="'about'" :cta="'Start a project'" /></div>
      <div data-slot="template-section"><HeroCentered :title="'We go and ask the people you are building for'" :badge="'Taking two projects for spring'" :subtitle="'Fieldnote is a four-person research studio. We sit with your users, in their kitchens and clinics and depots, and come back with what to build next.'" :primary="'Start a project'" :secondary="'Read our method'" /></div>
      <div data-slot="template-section"><StatsCounters :items="numbers" :heading="'Twelve years of fieldwork'" :subtitle="'Small numbers on purpose: we take six projects a year.'" /></div>
      <div data-slot="template-section"><TeamGrid :title="'The whole studio'" :members="team" :subtitle="'No juniors on your project and nobody you won’t meet.'" /></div>
      <div data-slot="template-section"><LogosCycle :logos="clients" :heading="'Recent fieldwork for'" /></div>
      <div data-slot="template-section"><ContactForm :title="'Tell us what you’re trying to learn'" :subtitle="'A paragraph is plenty. Imogen reads every message herself.'" :details="contact" /></div>
      <div data-slot="template-section"><FooterColumns :brand="'Fieldnote'" :columns="footer" :tagline="'Research studio, London and anywhere with a train station.'" :legal="'© 2026 Fieldnote Research Ltd.'" :social="['LinkedIn', 'Instagram']" /></div>
    </main>
  </div>
</template>
