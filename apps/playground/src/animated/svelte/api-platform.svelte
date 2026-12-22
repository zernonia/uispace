<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroSearch from '@registry/svelte/hero-search.svelte'
  import FeaturesList from '@registry/svelte/features-list.svelte'
  import IntegrationsGrid from '@registry/svelte/integrations-grid.svelte'
  import StatusPage from '@registry/svelte/status-page.svelte'
  import PricingSlider from '@registry/svelte/pricing-slider.svelte'
  import FooterColumns from '@registry/svelte/footer-columns.svelte'
  import FlowLines from '@registry/svelte/flow-lines.svelte'
  import Constellation from '@registry/svelte/constellation.svelte'
  import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, themeStyle } from '../template-content/api-platform'
</script>

<div data-slot="template-page">
  <main data-template="api-platform" data-us-scheme="dark" data-template-look="guides" style={themeStyle}>
    <div data-slot="template-section"><NavbarMega brand={'relay'} menus={menus} links={['Pricing', 'Status']} cta={'Get API keys'} /></div>
    <div data-slot="template-section" data-backdrop="flow-lines">
      <FlowLines />
      <HeroSearch heading={'Every channel, one API'} subheading={'Send SMS, WhatsApp, email and push from one endpoint, with fallbacks, retries and webhooks you can trust. Search the docs to start.'} examples={examples} popular={popular} button={'Search docs'} />
    </div>
    <div data-slot="template-section"><FeaturesList heading={'Boring in the best way'} subheading={'The parts of messaging you should not have to build.'} eyebrow={'Why Relay'} items={reasons} button={'Read the quickstart'} /></div>
    <div data-slot="template-section"><IntegrationsGrid title={'Connects to your stack'} subtitle={'Or call us from anywhere with HTTP.'} items={integrations} /></div>
    <div data-slot="template-section"><StatusPage brand={'Relay'} components={services} incidents={incidents} /></div>
    <div data-slot="template-section" data-backdrop="constellation">
      <Constellation speed={0.5} />
      <PricingSlider title={'Pay per message, on the page'} subtitle={'Volume pricing for every channel. No contracts.'} unit={'messages a month'} stops={volume} index={2} features={included} cta={'Get API keys'} />
    </div>
    <div data-slot="template-section"><FooterColumns brand={'relay'} tagline={'Every channel, one API.'} columns={footer} legal={'© 2026 Relay Communications, Inc.'} /></div>
  </main>
</div>
