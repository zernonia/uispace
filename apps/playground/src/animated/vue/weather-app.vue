<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Weather app: Nimbus, weather that tells you what to wear: a rain-on-glass hero with the app sliding through screens, the features told as you scroll, reviews, one plan and a download with birds wheeling behind it.
import Navbar from '@registry/vue/navbar.vue'
import HeroApp from '@registry/vue/hero-app.vue'
import FeaturesScroll from '@registry/vue/features-scroll.vue'
import ReviewsSummary from '@registry/vue/reviews-summary.vue'
import PricingSingle from '@registry/vue/pricing-single.vue'
import CtaDownload from '@registry/vue/cta-download.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import RainGlass from '@registry-pro/vue/rain-glass.vue'
import BirdFlock from '@registry-pro/vue/bird-flock.vue'
import { footer, platforms, reviews, screens, story, theme } from '../template-content/weather-app'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="weather-app" data-us="" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Nimbus'" :links="[{ id: 'app', label: 'App' }, { id: 'plus', label: 'Nimbus+' }, { id: 'data', label: 'Our data' }]" :value="'app'" :cta="'Get Nimbus'" /></div>
      <div data-slot="template-section" data-backdrop="rain-glass">
        <RainGlass />
        <HeroApp :heading="'Know when to take the umbrella'" :screens="screens" :subheading="'Rain to the minute, and what to wear in plain words. Nimbus blends radar from four agencies, so it is right more often than the sky.'" :rating="'4.8 from 96,000 ratings'" />
      </div>
      <div data-slot="template-section"><FeaturesScroll :heading="'Weather, translated'" :items="story" :subheading="'Scroll for the three things Nimbus does differently.'" /></div>
      <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'Dry, happy people'" /></div>
      <div data-slot="template-section"><PricingSingle :plan="'Nimbus+'" :monthly="3" :yearly="2" :features="['Minute rain alerts', 'Plan around rain', 'No ads', 'Family sharing', 'Widgets']" :text="'Minute-by-minute rain, plans that move with the weather and no ads. Share with your family.'" :min-seats="1" /></div>
      <div data-slot="template-section" data-backdrop="bird-flock">
        <BirdFlock />
        <CtaDownload :heading="'Free, with no ads for a month'" :platforms="platforms" :subheading="'Then free forever, or Nimbus+ for the good stuff.'" :app="'Nimbus'" :version="'7.1'" />
      </div>
      <div data-slot="template-section"><FooterNewsletter :brand="'Nimbus'" :columns="footer" :tagline="'Weather, translated.'" :note="'Made in Edinburgh, where it rains'" /></div>
    </main>
  </div>
</template>
