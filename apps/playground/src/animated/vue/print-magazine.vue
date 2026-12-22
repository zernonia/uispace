<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Print magazine: Inkwell, a printed quarterly about cities: a paper-white page with a moving halftone behind the hero, stories with a cover feature, why subscribe, readers’ words and one plan.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import BlogFeatured from '@registry/vue/blog-featured.vue'
import FeaturesBento from '@registry/vue/features-bento.vue'
import TestimonialsCarousel from '@registry/vue/testimonials-carousel.vue'
import PricingSingle from '@registry/vue/pricing-single.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import Halftone from '@registry/vue/halftone.vue'
import { footer, nav, perks, stories, words, theme } from '../template-content/print-magazine'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="print-magazine" data-us-scheme="light" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Inkwell'" :links="nav" :value="'issues'" :cta="'Subscribe'" /></div>
      <div data-slot="template-section" data-backdrop="halftone">
        <Halftone :color="'oklch(0.86 0.05 15)'" />
        <HeroCentered :title="'Cities, told by the people awake in them'" :badge="'Issue 24: Night shifts'" :subtitle="'A printed quarterly of long stories, photographs and drawings. One hundred and ninety-six pages, no adverts.'" :primary="'Subscribe'" :secondary="'Read a story'" />
      </div>
      <div data-slot="template-section"><BlogFeatured :heading="'From the latest issue'" :posts="stories" :subheading="'Three of the twelve stories.'" /></div>
      <div data-slot="template-section"><FeaturesBento :title="'Why print'" :items="perks" :subtitle="'Because some things deserve paper.'" /></div>
      <div data-slot="template-section"><TestimonialsCarousel :items="words" :heading="'Readers'" /></div>
      <div data-slot="template-section"><PricingSingle :plan="'A year of Inkwell'" :monthly="6" :yearly="5" :features="['4 printed issues', 'Back issues online', 'Reader nights', 'Free worldwide delivery']" :text="'Four issues, every back issue online and a seat at reader nights. Delivered anywhere.'" :min-seats="1" :unit="'subscription'" :cta="'Subscribe'" /></div>
      <div data-slot="template-section"><FooterNewsletter :brand="'Inkwell'" :columns="footer" :tagline="'Cities, in print.'" :note="'Printed in Verona'" :heading="'One story, on us'" :text="'A piece from the archive on the first Sunday of the month.'" :placeholder="'you@example.com'" /></div>
    </main>
  </div>
</template>
