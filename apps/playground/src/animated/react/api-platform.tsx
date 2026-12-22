/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroSearch } from '@registry/react/hero-search'
import { FeaturesList } from '@registry/react/features-list'
import { IntegrationsGrid } from '@registry/react/integrations-grid'
import { StatusPage } from '@registry/react/status-page'
import { PricingSlider } from '@registry/react/pricing-slider'
import { FooterColumns } from '@registry/react/footer-columns'
import { FlowLines } from '@registry/react/flow-lines'
import { Constellation } from '@registry/react/constellation'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, theme } from '../template-content/api-platform'

// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
export function Example() {
  return (
    <div data-slot="template-page">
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
    </div>
  )
}
