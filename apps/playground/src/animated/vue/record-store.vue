<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
import Navbar from '@registry/vue/navbar.vue'
import HeroRotating from '@registry/vue/hero-rotating.vue'
import ProductGrid from '@registry/vue/product-grid.vue'
import PodcastEpisodes from '@registry/vue/podcast-episodes.vue'
import EventsList from '@registry/vue/events-list.vue'
import CtaBanner from '@registry/vue/cta-banner.vue'
import TestimonialsMarquee from '@registry/vue/testimonials-marquee.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import DitherGradient from '@registry-pro/vue/dither-gradient.vue'
import VinylPlayer from '@registry-pro/vue/vinyl-player.vue'
import { footer, gigs, nav, records, sessions, voices, words, theme } from '../template-content/record-store'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="record-store" data-us-scheme="dark" :style="theme">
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
      <div data-slot="template-section"><FooterNewsletter :brand="'Groove'" :tagline="'Records since 1994.'" :columns="footer" :note="'Call Lane, Leeds'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" /></div>
    </main>
  </div>
</template>
