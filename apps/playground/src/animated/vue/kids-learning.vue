<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Kids learning app: Pebble, maths games for curious kids: a bright, rounded page whose hero is the first game, make ten, with bubbles rising behind it; then three steps, a welcome flow for parents, a library, parents’ voices, plans and a banner over bouncing voxels.
import Navbar from '@registry/vue/navbar.vue'
import HeroGame from '@registry/vue/hero-game.vue'
import FeaturesSteps from '@registry/vue/features-steps.vue'
import OnboardingWelcome from '@registry/vue/onboarding-welcome.vue'
import ResourceLibrary from '@registry/vue/resource-library.vue'
import TestimonialsMarquee from '@registry/vue/testimonials-marquee.vue'
import PricingToggle from '@registry/vue/pricing-toggle.vue'
import CtaBanner from '@registry/vue/cta-banner.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import Bubbles from '@registry/vue/bubbles.vue'
import VoxelWave from '@registry/vue/voxel-wave.vue'
import { ages, cheers, footer, how, library, loves, nav, parents, plans, rounds, theme } from '../template-content/kids-learning'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="kids-learning" data-us="" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Pebble'" :links="nav" :value="'games'" :cta="'Play free'" /></div>
      <div data-slot="template-section" data-backdrop="bubbles">
        <Bubbles />
        <HeroGame :heading="'Maths that feels like playing'" :rounds="rounds" :subheading="'Ten-minute games for ages 4 to 11 that adjust to your child. Try this one.'" :primary="'Play free'" :note="'No ads. No streaks. No shouting.'" :cheers="cheers" />
      </div>
      <div data-slot="template-section"><FeaturesSteps :title="'How Pebble works'" :items="how" :subtitle="'Ten minutes a day is plenty.'" /></div>
      <div data-slot="template-section"><OnboardingWelcome :roles="ages" :interests="loves" :product="'Pebble'" :question="'How old is your child?'" :hint="'We start with games that fit, and adjust as they play.'" :interests-question="'What do they love?'" /></div>
      <div data-slot="template-section"><ResourceLibrary :heading="'For grown-ups'" :resources="library" :subheading="'Guides, songs and printables to play away from the screen.'" /></div>
      <div data-slot="template-section"><TestimonialsMarquee :title="'Parents say'" :items="parents" /></div>
      <div data-slot="template-section"><PricingToggle :title="'Free to play'" :plans="plans" :subtitle="'Five games free forever. Family unlocks the rest.'" /></div>
      <div data-slot="template-section" data-backdrop="voxel-wave">
        <VoxelWave :speed="0.7" />
        <CtaBanner :title="'Their first game is ready'" :subtitle="'No sign-up needed to try.'" :primary="'Play free'" />
      </div>
      <div data-slot="template-section"><FooterNewsletter :brand="'Pebble'" :columns="footer" :tagline="'Maths that feels like playing.'" :note="'Made in Dublin'" :heading="'A new game every month'" :text="'Plus one idea to play at the kitchen table. For grown-ups, once a month.'" :placeholder="'you@example.com'" /></div>
    </main>
  </div>
</template>
