<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Craft shop: Fold, paper and lessons for origami: a crane folding itself behind the hero, the kits, three steps, a tutorial library, customers’ words and a sign-up over paper particles that change shape.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import ProductGrid from '@registry/vue/product-grid.vue'
import FeaturesSteps from '@registry/vue/features-steps.vue'
import ResourceLibrary from '@registry/vue/resource-library.vue'
import TestimonialsMarquee from '@registry/vue/testimonials-marquee.vue'
import CtaEmail from '@registry/vue/cta-email.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import OrigamiCrane from '@registry-pro/vue/origami-crane.vue'
import ParticleMorph from '@registry-pro/vue/particle-morph.vue'
import { footer, how, kits, nav, tutorials, voices, theme } from '../template-content/origami-studio'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="origami-studio" data-us-scheme="light" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Fold'" :links="nav" :value="'shop'" :cta="'Shop kits'" /></div>
      <div data-slot="template-section" data-backdrop="origami-crane">
        <OrigamiCrane :speed="0.5" />
        <HeroCentered :badge="'New: modular stars kit'" :title="'One square of paper, a thousand things'" :subtitle="'Japanese washi, kits cut to size and slow videos that show every crease. Your first crane takes twelve minutes.'" :primary="'Shop kits'" :secondary="'Fold a crane now'" />
      </div>
      <div data-slot="template-section"><ProductGrid :heading="'Kits and paper'" :subheading="'Everything cut, printed and ready.'" :items="kits" :currency="'GBP'" /></div>
      <div data-slot="template-section"><FeaturesSteps :title="'How it works'" :subtitle="'Calm, slow, and very satisfying.'" :items="how" /></div>
      <div data-slot="template-section"><ResourceLibrary :heading="'Learn to fold'" :subheading="'Free videos, guides and printable diagrams.'" :resources="tutorials" /></div>
      <div data-slot="template-section"><TestimonialsMarquee :title="'Folders say'" :items="voices" /></div>
      <div data-slot="template-section" data-backdrop="particle-morph">
        <ParticleMorph :speed="0.5" />
        <CtaEmail :title="'A new model every Sunday'" :subtitle="'One diagram, one video, ten quiet minutes.'" :placeholder="'you@email.com'" :button="'Send me folds'" />
      </div>
      <div data-slot="template-section"><FooterNewsletter :brand="'Fold'" :tagline="'Paper, kits and lessons.'" :columns="footer" :note="'Folded in Bath'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" /></div>
    </main>
  </div>
</template>
