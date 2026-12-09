<script setup lang="ts">
// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
import Navbar from './components/uiverse/navbar.vue'
import HeroRotating from './components/uiverse/hero-rotating.vue'
import ProductGrid from './components/uiverse/product-grid.vue'
import PodcastEpisodes from './components/uiverse/podcast-episodes.vue'
import EventsList from './components/uiverse/events-list.vue'
import CtaBanner from './components/uiverse/cta-banner.vue'
import TestimonialsMarquee from './components/uiverse/testimonials-marquee.vue'
import FooterNewsletter from './components/uiverse/footer-newsletter.vue'
import DitherGradient from './components/uiverse-pro/dither-gradient.vue'
import VinylPlayer from './components/uiverse-pro/vinyl-player.vue'
import { footer, gigs, nav, records, sessions, voices, words, theme } from './content'
</script>

<template>
  <main data-template="record-store" data-uv-scheme="dark" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Groove'" :links="nav" :value="'records'" :cta="'Sell us records'" /></div>
    <div data-slot="template-section" data-backdrop="dither-gradient">
      <DitherGradient :speed="0.5" />
      <HeroRotating :title="'Thirty thousand records of'" :words="words" :subtitle="'An independent record shop in Leeds since 1994: new and second-hand vinyl, staff picks and gigs in the back room.'" :secondary="'This week’s gig'" :primary="'Shop new arrivals'" />
    </div>
    <div data-slot="template-section"><ProductGrid :heading="'New in this week'" :subheading="'Picked by the people behind the counter.'" :items="records" :currency="'GBP'" /></div>
    <div data-slot="template-section"><PodcastEpisodes :show="'Sunday sessions'" :heading="'From the back room'" :episodes="sessions" /></div>
    <div data-slot="template-section"><EventsList :heading="'In-store'" :subheading="'Gigs, fairs and a listening club.'" :events="gigs" /></div>
    <div data-slot="template-section" data-backdrop="vinyl-player">
      <VinylPlayer :speed="0.6" />
      <CtaBanner :title="'Drop the needle'" :subtitle="'Bring a stack of records you are done with; leave with credit and something new.'" :primary="'Sell us records'" :secondary="'Opening hours'" />
    </div>
    <div data-slot="template-section"><TestimonialsMarquee :title="'Regulars'" :items="voices" /></div>
    <div data-slot="template-section"><FooterNewsletter :brand="'Groove'" :tagline="'Records since 1994.'" :columns="footer" :note="'Call Lane, Leeds'" /></div>
  </main>
</template>
