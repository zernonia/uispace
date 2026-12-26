/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroRequest } from '@registry/react/hero-request'
import { FeaturesList } from '@registry/react/features-list'
import { CaseStudy } from '@registry/react/case-study'
import { StatusPage } from '@registry/react/status-page'
import { IntegrationsGrid } from '@registry/react/integrations-grid'
import { PricingSlider } from '@registry/react/pricing-slider'
import { CtaBanner } from '@registry/react/cta-banner'
import { FooterColumns } from '@registry/react/footer-columns'
import { FlowLines } from '@registry/react/flow-lines'
import { cases, footer, incidents, included, integrations, menus, reasons, results, samples, services, volume, theme } from '../template-content/api-platform'

// API platform: Relay, one API for WhatsApp, SMS, email and push: a hero where you send a request and watch it fall back from one channel to the next, a customer’s numbers, the public status page, prices on the page and one call to action over flowing lines.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="api-platform" data-us="" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
        <div data-slot="template-section"><NavbarMega brand={'relay'} menus={menus} links={['Pricing', 'Status']} cta={'Get API keys'} /></div>
        <div data-slot="template-section"><HeroRequest heading={'Send it once. It arrives.'} samples={samples} cases={cases} subheading={'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'} primary={'Get API keys'} secondary={'Read the docs'} note={'1,000 messages free every month. No card.'} sender={'Corner Bakery'} message={'Your order is ready. Show 4829 at the counter.'} /></div>
        <div data-slot="template-section"><FeaturesList heading={'The parts you’d rather not build'} items={reasons} subheading={'Every messaging system ends up needing these. Yours starts with them.'} button={'Read the quickstart'} /></div>
        <div data-slot="template-section"><CaseStudy company={'Parcelwise'} quote={'We had four vendors and a spreadsheet of which country used which. Moving to Relay took an afternoon, and support stopped hearing about missing codes.'} author={'Ines Duarte'} metrics={results} byline={'Staff engineer, Parcelwise'} hue={260} link={'How they moved'} /></div>
        <div data-slot="template-section"><StatusPage brand={'Relay'} components={services} incidents={incidents} /></div>
        <div data-slot="template-section"><IntegrationsGrid title={'Already in your stack'} items={integrations} subtitle={'Or call it from anything that speaks HTTP.'} /></div>
        <div data-slot="template-section"><PricingSlider title={'Pay for what arrives'} unit={'messages a month'} stops={volume} cta={'Get API keys'} subtitle={'Every price is on this page. No contracts, no sales call.'} index={2} features={included} /></div>
        <div data-slot="template-section" data-backdrop="flow-lines">
          <FlowLines />
          <CtaBanner title={'Send your first message in five minutes'} subtitle={'The first thousand every month are free.'} primary={'Get API keys'} secondary={'Read the docs'} />
        </div>
        <div data-slot="template-section"><FooterColumns brand={'relay'} columns={footer} tagline={'Send it once. It arrives.'} legal={'© 2026 Relay Communications, Inc.'} /></div>
      </main>
    </div>
  )
}
