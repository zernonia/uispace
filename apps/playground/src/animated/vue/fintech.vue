<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// Fintech platform: Ledgerline, payouts for marketplaces: a teal page with a split hero on drifting silk, live volume cards, a bento, a customer story that counts its results, usage pricing and a sign-up over flowing lines.
import Navbar from '@registry/vue/navbar.vue'
import HeroSplit from '@registry/vue/hero-split.vue'
import LogosCycle from '@registry/vue/logos-cycle.vue'
import StatsCards from '@registry/vue/stats-cards.vue'
import FeaturesBento from '@registry/vue/features-bento.vue'
import CaseStudy from '@registry/vue/case-study.vue'
import PricingSlider from '@registry/vue/pricing-slider.vue'
import FaqSplit from '@registry/vue/faq-split.vue'
import CtaEmail from '@registry/vue/cta-email.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import Silk from '@registry/vue/silk.vue'
import FlowLines from '@registry/vue/flow-lines.vue'
import { cards, clients, faqs, footer, included, nav, points, results, tiles, volume, theme } from '../template-content/fintech'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="fintech" data-us="" data-us-scheme="dark" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><Navbar :brand="'Ledgerline'" :links="nav" :value="'product'" :cta="'Get API keys'" /></div>
      <div data-slot="template-section" data-backdrop="silk">
        <Silk :speed="0.5" />
        <HeroSplit :title="'Pay every seller, in every currency, on time'" :subtitle="'Ledgerline is the payout and ledger layer for marketplaces. Two API calls, and your sellers are paid the same day.'" :points="points" :cta="'Start in sandbox'" />
      </div>
      <div data-slot="template-section"><LogosCycle :logos="clients" :heading="'Moving money for'" /></div>
      <div data-slot="template-section"><StatsCards :items="cards" :heading="'This month on Ledgerline'" /></div>
      <div data-slot="template-section"><FeaturesBento :title="'Everything between checkout and payout'" :items="tiles" :subtitle="'Onboarding, ledger, payouts and the reports finance asks for.'" /></div>
      <div data-slot="template-section"><CaseStudy :company="'Stallholder'" :quote="'We moved forty thousand sellers to Ledgerline in a week. Payout tickets dropped by two thirds, and finance closes the month in a day.'" :author="'Nadia Rahman'" :metrics="results" :byline="'CFO, Stallholder'" :hue="175" /></div>
      <div data-slot="template-section"><PricingSlider :title="'One price, by volume'" :unit="'dollars a month'" :stops="volume" :cta="'Start in sandbox'" :subtitle="'No per-payout fees on local rails. No minimums.'" :index="2" :features="included" /></div>
      <div data-slot="template-section"><FaqSplit :title="'The questions finance asks'" :items="faqs" :subtitle="'Or email compliance@ledgerline.com.'" /></div>
      <div data-slot="template-section" data-backdrop="flow-lines">
        <FlowLines />
        <CtaEmail :title="'Get sandbox keys today'" :subtitle="'Production access usually takes four days.'" :placeholder="'you@marketplace.com'" :button="'Get keys'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'Ledgerline'" :columns="footer" :tagline="'Payouts and ledgers for marketplaces.'" :legal="'© 2026 Ledgerline Ltd. Sample company.'" /></div>
    </main>
  </div>
</template>
