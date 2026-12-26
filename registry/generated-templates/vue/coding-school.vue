<script setup lang="ts">
// Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
import Navbar from './components/uispace/navbar.vue'
import HeroRotating from './components/uispace/hero-rotating.vue'
import FeaturesTabs from './components/uispace/features-tabs.vue'
import ResourceLibrary from './components/uispace/resource-library.vue'
import TestimonialsMarquee from './components/uispace/testimonials-marquee.vue'
import PricingToggle from './components/uispace/pricing-toggle.vue'
import FaqSearch from './components/uispace/faq-search.vue'
import CtaBanner from './components/uispace/cta-banner.vue'
import FooterNewsletter from './components/uispace/footer-newsletter.vue'
import JuliaFractal from './components/uispace-pro/julia-fractal.vue'
import Truchet from './components/uispace-pro/truchet.vue'
import { courses, faqs, footer, library, nav, plans, voices, words, theme } from './content'
</script>

<template>
  <main data-template="coding-school" data-us="" data-us-scheme="dark" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'fractal.school'" :links="nav" :value="'courses'" :cta="'Enrol'" /></div>
    <div data-slot="template-section" data-backdrop="julia-fractal">
      <JuliaFractal :speed="0.5" />
      <HeroRotating :title="'Learn to make'" :words="words" :subtitle="'Online courses in creative coding, taught by artists who ship. Start with a gradient; finish with a world.'" :primary="'See the courses'" :secondary="'Free library'" />
    </div>
    <div data-slot="template-section"><FeaturesTabs :title="'Courses'" :items="courses" :subtitle="'Pick one or take them all.'" /></div>
    <div data-slot="template-section"><ResourceLibrary :heading="'Free library'" :resources="library" :subheading="'Guides, videos and starter repos.'" /></div>
    <div data-slot="template-section"><TestimonialsMarquee :title="'Students'" :items="voices" /></div>
    <div data-slot="template-section"><PricingToggle :title="'Start free'" :plans="plans" :subtitle="'Pay when you want the courses.'" /></div>
    <div data-slot="template-section"><FaqSearch :title="'Questions'" :items="faqs" :subtitle="'Search, or ask in Discord.'" /></div>
    <div data-slot="template-section" data-backdrop="truchet">
      <Truchet :speed="0.5" />
      <CtaBanner :title="'Your first shader is ten minutes away'" :subtitle="'Open the editor; no sign-up needed.'" :primary="'Start lesson one'" :secondary="'See the gallery'" />
    </div>
    <div data-slot="template-section"><FooterNewsletter :brand="'fractal.school'" :columns="footer" :tagline="'Creative coding, taught well.'" :note="'Taught from Berlin'" /></div>
  </main>
</template>
