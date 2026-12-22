<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
import Navbar from '@registry/vue/navbar.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import ProductGrid from '@registry/vue/product-grid.vue'
import FeaturesAlternating from '@registry/vue/features-alternating.vue'
import ReviewsSummary from '@registry/vue/reviews-summary.vue'
import FooterNewsletter from '@registry/vue/footer-newsletter.vue'
import Flames from '@registry-pro/vue/flames.vue'
import Lanterns from '@registry/vue/lanterns.vue'
import { candles, footer, nav, reviews, story, theme } from '../template-content/candle-shop'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="candle-shop" data-us-scheme="dark" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Hearth'" :links="nav" :value="'shop'" :cta="'Shop candles'" /></div>
      <div data-slot="template-section" data-backdrop="flames">
        <Flames :speed="0.7" />
        <HeroCentered :badge="'Winter orange is back'" :title="'Light something slow'" :subtitle="'Hand-poured rapeseed wax, scents made in Grasse and jars we refill for life. Sixty hours of quiet in every one.'" :primary="'Shop candles'" :secondary="'How refills work'" />
      </div>
      <div data-slot="template-section"><ProductGrid :heading="'The candles'" :subheading="'Poured in Hereford, one batch a day.'" :items="candles" :currency="'GBP'" /></div>
      <div data-slot="template-section"><FeaturesAlternating :heading="'Made to burn, then to come back'" :items="story" /></div>
      <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'Lit in living rooms'" /></div>
      <div data-slot="template-section" data-backdrop="lanterns">
        <Lanterns :speed="0.5" />
        <FooterNewsletter :brand="'Hearth'" :tagline="'Candles poured by hand.'" :columns="footer" :note="'Hereford, England'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" />
      </div>
    </main>
  </div>
</template>
