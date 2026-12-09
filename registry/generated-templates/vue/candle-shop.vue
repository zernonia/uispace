<script setup lang="ts">
// Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
import Navbar from './components/uiverse/navbar.vue'
import HeroCentered from './components/uiverse/hero-centered.vue'
import ProductGrid from './components/uiverse/product-grid.vue'
import FeaturesAlternating from './components/uiverse/features-alternating.vue'
import ReviewsSummary from './components/uiverse/reviews-summary.vue'
import FooterNewsletter from './components/uiverse/footer-newsletter.vue'
import Flames from './components/uiverse-pro/flames.vue'
import Lanterns from './components/uiverse-pro/lanterns.vue'
import { candles, footer, nav, reviews, story, theme } from './content'
</script>

<template>
  <main data-template="candle-shop" data-uv-scheme="dark" :style="theme">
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
      <FooterNewsletter :brand="'Hearth'" :tagline="'Candles poured by hand.'" :columns="footer" :note="'Hereford, England'" />
    </div>
  </main>
</template>
