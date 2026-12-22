<script setup lang="ts">
// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
import NavbarMega from './components/uispace/navbar-mega.vue'
import HeroSplit from './components/uispace/hero-split.vue'
import ProductGrid from './components/uispace/product-grid.vue'
import FeaturesCompare from './components/uispace/features-compare.vue'
import ReviewsSummary from './components/uispace/reviews-summary.vue'
import CheckoutSummary from './components/uispace/checkout-summary.vue'
import FooterNewsletter from './components/uispace/footer-newsletter.vue'
import Keycaps from './components/uispace-pro/keycaps.vue'
import NeonGrid from './components/uispace/neon-grid.vue'
import { boards, cart, footer, menus, points, reviews, shipping, versus, theme } from './content'
</script>

<template>
  <main data-template="keyboard-shop" data-us-scheme="dark" :style="theme">
    <div data-slot="template-section"><NavbarMega :brand="'keystroke'" :menus="menus" :links="['Sound tests', 'Build guide']" :cta="'Shop boards'" /></div>
    <div data-slot="template-section" data-backdrop="keycaps">
      <Keycaps :speed="0.6" />
      <HeroSplit :title="'Type on something you love'" :subtitle="'Gasket-mounted aluminium boards with hot-swap sockets, thick PBT caps and a sound you will want to record.'" :points="points" :cta="'Shop the K65'" />
    </div>
    <div data-slot="template-section"><ProductGrid :heading="'Boards and parts'" :subheading="'Build it, swap it, make it yours.'" :items="boards" /></div>
    <div data-slot="template-section"><FeaturesCompare :heading="'Not your office keyboard'" :subheading="'What changes when it is made to last.'" :us="'Keystroke'" :them="'Typical boards'" :rows="versus" /></div>
    <div data-slot="template-section"><ReviewsSummary :reviews="reviews" :heading="'Typists say'" /></div>
    <div data-slot="template-section"><CheckoutSummary :lines="cart" :deliveries="shipping" :currency="'USD'" :tax="0" /></div>
    <div data-slot="template-section" data-backdrop="neon-grid">
      <NeonGrid />
      <FooterNewsletter :brand="'keystroke'" :tagline="'Keyboards worth the noise.'" :columns="footer" :note="'Built in Portland'" :heading="'Get the monthly drop'" :text="'New components, blocks and the stories behind them. One email a month.'" />
    </div>
  </main>
</template>
