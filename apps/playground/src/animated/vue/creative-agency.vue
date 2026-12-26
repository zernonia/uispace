<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
import Navbar from '@registry/vue/navbar.vue'
import HeroRotating from '@registry/vue/hero-rotating.vue'
import CaseStudy from '@registry/vue/case-study.vue'
import FeaturesBento from '@registry/vue/features-bento.vue'
import TeamMembers from '@registry/vue/team-members.vue'
import TestimonialsMarquee from '@registry/vue/testimonials-marquee.vue'
import ContactSplit from '@registry/vue/contact-split.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import InkSmoke from '@registry-pro/vue/ink-smoke.vue'
import Kaleidoscope from '@registry-pro/vue/kaleidoscope.vue'
import { footer, nav, people, results, services, voices, ways, words, theme } from '../template-content/creative-agency'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="creative-agency" data-us="" data-us-scheme="dark" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Monograph'" :links="nav" :value="'work'" :cta="'Start a project'" /></div>
      <div data-slot="template-section" data-backdrop="ink-smoke">
        <InkSmoke />
        <HeroRotating :title="'We make'" :words="words" :subtitle="'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.'" :primary="'See the work'" :secondary="'Studio'" />
      </div>
      <div data-slot="template-section"><CaseStudy :company="'Halcyon Audio'" :quote="'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.'" :author="'Clara Voss'" :metrics="results" :byline="'Founder, Halcyon Audio'" :hue="25" /></div>
      <div data-slot="template-section"><FeaturesBento :title="'What we do'" :items="services" :subtitle="'Four things, done properly.'" /></div>
      <div data-slot="template-section"><TeamMembers :heading="'The studio'" :people="people" :subheading="'Four people. You meet all of us.'" /></div>
      <div data-slot="template-section"><TestimonialsMarquee :title="'Said about us'" :items="voices" /></div>
      <div data-slot="template-section" data-backdrop="kaleidoscope">
        <Kaleidoscope :speed="0.4" />
        <ContactSplit :heading="'Tell us about it'" :ways="ways" :subheading="'A paragraph is enough. We reply to every message.'" :topics="['Brand', 'Website', 'Motion', 'Launch']" :city="'Porto'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'Monograph'" :columns="footer" :tagline="'Brands, motion and launches.'" :legal="'© 2026 Monograph Studio Lda.'" /></div>
    </main>
  </div>
</template>
