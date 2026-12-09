<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
import NavbarMega from '@registry/vue/navbar-mega.vue'
import HeroCentered from '@registry/vue/hero-centered.vue'
import FeaturesCompare from '@registry/vue/features-compare.vue'
import StatsCards from '@registry/vue/stats-cards.vue'
import PricingToggle from '@registry/vue/pricing-toggle.vue'
import FaqSplit from '@registry/vue/faq-split.vue'
import CtaDownload from '@registry/vue/cta-download.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import WarpTunnel from '@registry-pro/vue/warp-tunnel.vue'
import NeonGrid from '@registry-pro/vue/neon-grid.vue'
import { cards, faqs, footer, menus, plans, platforms, versus, theme } from '../template-content/vpn'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="vpn" data-uv-scheme="dark" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><NavbarMega :brand="'Warpline'" :menus="menus" :links="['Pricing', 'Servers']" :cta="'Get Warpline'" /></div>
      <div data-slot="template-section" data-backdrop="warp-tunnel">
        <WarpTunnel :speed="0.6" />
        <HeroCentered :badge="'Audited no-logs, December 2026'" :title="'Private, at the speed of your line'" :subtitle="'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.'" :primary="'Get Warpline'" :secondary="'Read the audit'" />
      </div>
      <div data-slot="template-section"><FeaturesCompare :heading="'Faster, and checked'" :subheading="'Warpline against the average big-name VPN.'" :us="'Warpline'" :them="'Typical VPN'" :rows="versus" /></div>
      <div data-slot="template-section"><StatsCards :items="cards" :heading="'Right now on the network'" /></div>
      <div data-slot="template-section"><PricingToggle :title="'Free, or everything'" :subtitle="'Thirty-day refund, no questions.'" :plans="plans" /></div>
      <div data-slot="template-section"><FaqSplit :title="'Privacy questions'" :subtitle="'Our transparency report has the rest.'" :items="faqs" /></div>
      <div data-slot="template-section" data-backdrop="neon-grid">
        <NeonGrid />
        <CtaDownload :heading="'Every device, one account'" :subheading="'Ten devices on Plus. Open-source apps on every platform.'" :app="'Warpline'" :version="'6.2'" :platforms="platforms" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'Warpline'" :tagline="'Private, at full speed.'" :columns="footer" :legal="'© 2026 Warpline AG, Zürich'" /></div>
    </main>
  </div>
</template>
