<script setup lang="ts">
// Fintech platform: Ledgerline, payouts for marketplaces: a teal page with a split hero on drifting silk, live volume cards, a bento, a customer story that counts its results, usage pricing and a sign-up over flowing lines.
import Navbar from './components/uiverse/navbar.vue'
import HeroSplit from './components/uiverse/hero-split.vue'
import LogosCycle from './components/uiverse/logos-cycle.vue'
import StatsCards from './components/uiverse/stats-cards.vue'
import FeaturesBento from './components/uiverse/features-bento.vue'
import CaseStudy from './components/uiverse/case-study.vue'
import PricingSlider from './components/uiverse/pricing-slider.vue'
import FaqSplit from './components/uiverse/faq-split.vue'
import CtaEmail from './components/uiverse/cta-email.vue'
import FooterColumns from './components/uiverse/footer-columns.vue'
import Silk from './components/uiverse-pro/silk.vue'
import FlowLines from './components/uiverse-pro/flow-lines.vue'
import { cards, clients, faqs, footer, included, nav, points, results, tiles, volume, theme } from './content'
</script>

<template>
  <main data-template="fintech" data-uv-scheme="dark" data-template-look="guides" :style="theme">
    <div data-slot="template-section"><Navbar :brand="'Ledgerline'" :links="nav" :value="'product'" :cta="'Get API keys'" /></div>
    <div data-slot="template-section" data-backdrop="silk">
      <Silk :speed="0.5" />
      <HeroSplit :title="'Pay every seller, in every currency, on time'" :subtitle="'Ledgerline is the payout and ledger layer for marketplaces. Two API calls, and your sellers are paid the same day.'" :points="points" :cta="'Start in sandbox'" />
    </div>
    <div data-slot="template-section"><LogosCycle :heading="'Moving money for'" :logos="clients" /></div>
    <div data-slot="template-section"><StatsCards :items="cards" :heading="'This month on Ledgerline'" /></div>
    <div data-slot="template-section"><FeaturesBento :title="'Everything between checkout and payout'" :subtitle="'Onboarding, ledger, payouts and the reports finance asks for.'" :items="tiles" /></div>
    <div data-slot="template-section"><CaseStudy :company="'Stallholder'" :quote="'We moved forty thousand sellers to Ledgerline in a week. Payout tickets dropped by two thirds, and finance closes the month in a day.'" :author="'Nadia Rahman'" :byline="'CFO, Stallholder'" :metrics="results" :hue="175" /></div>
    <div data-slot="template-section"><PricingSlider :title="'One price, by volume'" :subtitle="'No per-payout fees on local rails. No minimums.'" :unit="'dollars a month'" :stops="volume" :index="2" :features="included" /></div>
    <div data-slot="template-section"><FaqSplit :title="'The questions finance asks'" :subtitle="'Or email compliance@ledgerline.com.'" :items="faqs" /></div>
    <div data-slot="template-section" data-backdrop="flow-lines">
      <FlowLines />
      <CtaEmail :title="'Get sandbox keys today'" :subtitle="'Production access usually takes four days.'" :placeholder="'you@marketplace.com'" :button="'Get keys'" />
    </div>
    <div data-slot="template-section"><FooterColumns :brand="'Ledgerline'" :tagline="'Payouts and ledgers for marketplaces.'" :columns="footer" :legal="'© 2026 Ledgerline Ltd. Authorised by the FCA (FRN 912034).'" /></div>
  </main>
</template>
