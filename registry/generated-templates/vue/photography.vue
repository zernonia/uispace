<script setup lang="ts">
// Photographer portfolio: Afterlight, a landscape photographer: a dusky serif page opening on a low sun over water, stories with a featured cover, prints and workshops in a bento, kind words and a contact half beside a paper boat in the rain.
import Navbar from './components/uispace/navbar.vue'
import HeroCentered from './components/uispace/hero-centered.vue'
import BlogFeatured from './components/uispace/blog-featured.vue'
import FeaturesBento from './components/uispace/features-bento.vue'
import TestimonialsCarousel from './components/uispace/testimonials-carousel.vue'
import ContactSplit from './components/uispace/contact-split.vue'
import FooterColumns from './components/uispace/footer-columns.vue'
import HorizonSun from './components/uispace-pro/horizon-sun.vue'
import PaperBoat from './components/uispace-pro/paper-boat.vue'
import { footer, nav, offers, stories, ways, words, theme } from './content'
</script>

<template>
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
</template>
