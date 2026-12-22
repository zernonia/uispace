import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroSearch } from './components/uispace/hero-search'
import { FeaturesList } from './components/uispace/features-list'
import { IntegrationsGrid } from './components/uispace/integrations-grid'
import { StatusPage } from './components/uispace/status-page'
import { PricingSlider } from './components/uispace/pricing-slider'
import { FooterColumns } from './components/uispace/footer-columns'
import { FlowLines } from './components/uispace/flow-lines'
import { Constellation } from './components/uispace/constellation'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, theme } from './content'

// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
export function ApiPlatformPage() {
  return (
    <main data-template="api-platform" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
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
  )
}
