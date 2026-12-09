<script setup lang="ts">
// Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
import Navbar from './components/uiverse/navbar.vue'
import HeroRotating from './components/uiverse/hero-rotating.vue'
import CaseStudy from './components/uiverse/case-study.vue'
import FeaturesBento from './components/uiverse/features-bento.vue'
import TeamMembers from './components/uiverse/team-members.vue'
import TestimonialsMarquee from './components/uiverse/testimonials-marquee.vue'
import ContactSplit from './components/uiverse/contact-split.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import InkSmoke from './components/uiverse-pro/ink-smoke.vue'
import Kaleidoscope from './components/uiverse-pro/kaleidoscope.vue'
import { footer, nav, people, results, services, voices, ways, words, theme } from './content'
</script>

<template>
  <main data-template="creative-agency" data-uv-scheme="dark" data-template-look="guides" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Monograph'" :links="nav" :value="'work'" :cta="'Start a project'" /></div>
    <div data-slot="template-section" data-backdrop="ink-smoke">
      <InkSmoke />
      <HeroRotating :title="'We make'" :words="words" :subtitle="'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.'" :secondary="'Studio'" :primary="'See the work'" />
    </div>
    <div data-slot="template-section"><CaseStudy :company="'Halcyon Audio'" :quote="'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.'" :author="'Clara Voss'" :byline="'Founder, Halcyon Audio'" :metrics="results" :hue="25" /></div>
    <div data-slot="template-section"><FeaturesBento :title="'What we do'" :subtitle="'Four things, done properly.'" :items="services" /></div>
    <div data-slot="template-section"><TeamMembers :heading="'The studio'" :subheading="'Four people. You meet all of us.'" :people="people" /></div>
    <div data-slot="template-section"><TestimonialsMarquee :title="'Said about us'" :items="voices" /></div>
    <div data-slot="template-section" data-backdrop="kaleidoscope">
      <Kaleidoscope :speed="0.4" />
      <ContactSplit :heading="'Tell us about it'" :subheading="'A paragraph is enough. We reply to every message.'" :ways="ways" :city="'Porto'" :topics="['Brand', 'Website', 'Motion', 'Launch']" />
    </div>
    <div data-slot="template-section"><FooterColumns :brand="'Monograph'" :tagline="'Brands, motion and launches.'" :columns="footer" :legal="'© 2026 Monograph Studio Lda.'" /></div>
  </main>
</template>
