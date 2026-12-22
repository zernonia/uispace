<script setup lang="ts">
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
import NavbarMega from '@registry/vue/navbar-mega.vue'
import HeroSearch from '@registry/vue/hero-search.vue'
import FeaturesList from '@registry/vue/features-list.vue'
import IntegrationsGrid from '@registry/vue/integrations-grid.vue'
import StatusPage from '@registry/vue/status-page.vue'
import PricingSlider from '@registry/vue/pricing-slider.vue'
import FooterColumns from '@registry/vue/footer-columns.vue'
import FlowLines from '@registry/vue/flow-lines.vue'
import Constellation from '@registry/vue/constellation.vue'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, theme } from '../template-content/api-platform'
</script>

<template>
  <div data-slot="template-page">
    <main data-template="api-platform" data-us-scheme="dark" data-template-look="guides" :style="theme">
      <div data-slot="template-section"><NavbarMega :brand="'relay'" :menus="menus" :links="['Pricing', 'Status']" :cta="'Get API keys'" /></div>
      <div data-slot="template-section" data-backdrop="flow-lines">
        <FlowLines />
        <HeroSearch :heading="'Every channel, one API'" :subheading="'Send SMS, WhatsApp, email and push from one endpoint, with fallbacks, retries and webhooks you can trust. Search the docs to start.'" :examples="examples" :popular="popular" :button="'Search docs'" />
      </div>
      <div data-slot="template-section"><FeaturesList :heading="'Boring in the best way'" :subheading="'The parts of messaging you should not have to build.'" :eyebrow="'Why Relay'" :items="reasons" :button="'Read the quickstart'" /></div>
      <div data-slot="template-section"><IntegrationsGrid :title="'Connects to your stack'" :subtitle="'Or call us from anywhere with HTTP.'" :items="integrations" /></div>
      <div data-slot="template-section"><StatusPage :brand="'Relay'" :components="services" :incidents="incidents" /></div>
      <div data-slot="template-section" data-backdrop="constellation">
        <Constellation :speed="0.5" />
        <PricingSlider :title="'Pay per message, on the page'" :subtitle="'Volume pricing for every channel. No contracts.'" :unit="'messages a month'" :stops="volume" :index="2" :features="included" :cta="'Get API keys'" />
      </div>
      <div data-slot="template-section"><FooterColumns :brand="'relay'" :tagline="'Every channel, one API.'" :columns="footer" :legal="'© 2026 Relay Communications, Inc.'" /></div>
    </main>
  </div>
</template>
