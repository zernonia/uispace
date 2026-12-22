<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Music app: Wavelength, music that adapts to what you are doing: a hot-pink night page whose app hero sits on a pulsing sound sphere, with live sessions, reviews, one plan and a download over a rolling sea of points.
import Navbar from '@registry/vue/navbar.vue'
import HeroApp from '@registry/vue/hero-app.vue'
import FeaturesList from '@registry/vue/features-list.vue'
import PodcastEpisodes from '@registry/vue/podcast-episodes.vue'
import ReviewsSummary from '@registry/vue/reviews-summary.vue'
import PricingSingle from '@registry/vue/pricing-single.vue'
import CtaDownload from '@registry/vue/cta-download.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import SoundSphere from '@registry-pro/vue/sound-sphere.vue'
import PointWave from '@registry-pro/vue/point-wave.vue'
import { features, footer, platforms, reviews, screens, sessions, theme } from '../template-content/music-app'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="music-app" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Wavelength'" :links="[{ id: 'listen', label: 'Listen' }, { id: 'sessions', label: 'Sessions' }, { id: 'pricing', label: 'Pricing' }]" :value="'listen'" :cta="'Get the app'" /></div>
      <div data-slot="template-section" data-backdrop="sound-sphere">
        <SoundSphere :speed="0.8" />
        <HeroApp :heading="'Music that knows what you are doing'" :subheading="'Writing, coding, running or falling asleep: Wavelength plays music made for the moment, and never the same mix twice.'" :screens="screens" :rating="'4.9 from 41,000 ratings'" />
      </div>
      <div data-slot="template-section"><FeaturesList :heading="'Not a playlist. A soundtrack.'" :subheading="'Generated from stems recorded by real musicians, shaped by what you are doing right now.'" :eyebrow="'How it works'" :items="features" :button="'Hear a sample'" /></div>
      <div data-slot="template-section"><PodcastEpisodes :show="'Live sessions'" :heading="'Recorded this week'" :episodes="sessions" /></div>
      <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'What listeners say'" /></div>
      <div data-slot="template-section"><PricingSingle :plan="'Wavelength Premium'" :text="'Every mode, offline downloads and the live sessions. Share it with your household.'" :monthly="9" :yearly="7" :features="['Every mode', 'Offline downloads', 'Live sessions', 'Up to 6 people', 'Sleep fade']" :min-seats="1" /></div>
      <div data-slot="template-section" data-backdrop="point-wave">
        <PointWave />
        <CtaDownload :heading="'Press play on focus'" :subheading="'Free for a month, then less than a coffee.'" :app="'Wavelength'" :version="'5.2'" :platforms="platforms" />
      </div>
      <div data-slot="template-section"><FooterNewsletter :brand="'Wavelength'" :tagline="'Music that knows what you are doing.'" :columns="footer" :note="'Made in Amsterdam'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" /></div>
    </main>
  </div>
</template>
