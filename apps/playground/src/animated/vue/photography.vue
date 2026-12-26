<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Photographer portfolio: Afterlight, a landscape photographer: a dusky serif page opening on a low sun over water, stories with a featured cover, prints and workshops in a bento, kind words and a contact half beside a paper boat in the rain.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import BlogFeatured from '@registry/vue/blog-featured.vue'
import FeaturesBento from '@registry/vue/features-bento.vue'
import TestimonialsCarousel from '@registry/vue/testimonials-carousel.vue'
import ContactSplit from '@registry/vue/contact-split.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import HorizonSun from '@registry-pro/vue/horizon-sun.vue'
import PaperBoat from '@registry-pro/vue/paper-boat.vue'
import { footer, nav, offers, stories, ways, words, theme } from '../template-content/photography'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="photography" data-us="" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Afterlight'" :links="nav" :value="'stories'" :cta="'Shop prints'" /></div>
      <div data-slot="template-section" data-backdrop="horizon-sun">
        <HorizonSun :speed="0.5" />
        <HeroCentered :title="'I wait for the light so you do not have to'" :badge="'New print edition: Skye, November'" :subtitle="'Elin Hart photographs the north of Scotland and Norway, mostly at the edges of the day. Prints, books and small workshops.'" :primary="'See the stories'" :secondary="'Shop prints'" />
      </div>
      <div data-slot="template-section"><BlogFeatured :heading="'Stories'" :posts="stories" :subheading="'Where the pictures came from.'" /></div>
      <div data-slot="template-section"><FeaturesBento :title="'Prints, workshops and commissions'" :items="offers" :subtitle="'Ways to take the light home.'" /></div>
      <div data-slot="template-section"><TestimonialsCarousel :items="words" :heading="'Kind words'" /></div>
      <div data-slot="template-section" data-backdrop="paper-boat">
        <PaperBoat :speed="0.6" />
        <ContactSplit :heading="'Commissions and questions'" :ways="ways" :subheading="'Hotels, books, albums and the occasional wedding on a hill.'" :topics="['Prints', 'Workshop', 'Commission', 'Licensing']" :city="'Isle of Skye'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'Afterlight'" :columns="footer" :tagline="'Landscape photography from the far north.'" :legal="'© 2026 Elin Hart. All photographs reserved.'" /></div>
    </main>
  </div>
</template>
