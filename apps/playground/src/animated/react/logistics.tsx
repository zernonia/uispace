/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroCentered } from '@registry/react/hero-centered'
import { LogosCycle } from '@registry/react/logos-cycle'
import { StatsCounters } from '@registry/react/stats-counters'
import { FeaturesScroll } from '@registry/react/features-scroll'
import { CaseStudy } from '@registry/react/case-study'
import { PricingSlider } from '@registry/react/pricing-slider'
import { CtaEmail } from '@registry/react/cta-email'
import { FooterColumns } from '@registry/react/footer-columns'
import { Globe } from '@registry-pro/react/globe'
import { DotField } from '@registry/react/dot-field'
import { carriers, footer, included, menus, numbers, results, steps, volume, theme } from '../template-content/logistics'

// Freight forwarder: Meridian Freight, shipping with live tracking: a globe turning behind the hero, carriers, numbers that count up, the journey told as you scroll, a customer story, volume pricing and a field of dots.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="logistics" data-us="" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
        <div data-slot="template-section"><NavbarMega brand={'Meridian'} menus={menus} links={['Pricing', 'Track']} cta={'Get a quote'} /></div>
        <div data-slot="template-section" data-backdrop="globe">
          <Globe speed={0.5} />
          <HeroCentered title={'Ship anywhere, and know where it is'} badge={'Live tracking on every container'} subtitle={'Ocean, air and rail across 142 ports, with customs filed for you and a real person who answers the phone.'} primary={'Get a quote'} secondary={'Track a shipment'} />
        </div>
        <div data-slot="template-section"><LogosCycle logos={carriers} heading={'Booking space with'} /></div>
        <div data-slot="template-section"><StatsCounters items={numbers} heading={'This year on Meridian'} subtitle={'Updated every Monday.'} /></div>
        <div data-slot="template-section"><FeaturesScroll heading={'From quote to quayside'} items={steps} subheading={'Scroll through a shipment.'} /></div>
        <div data-slot="template-section"><CaseStudy company={'Oakleaf Home'} quote={'We ship 900 containers a year from Asia. Meridian cut late deliveries by forty percent and nobody chases paperwork any more.'} author={'Grace Lin'} metrics={results} byline={'Head of supply chain, Oakleaf Home'} hue={220} /></div>
        <div data-slot="template-section"><PricingSlider title={'Platform pricing'} unit={'shipments a year'} stops={volume} subtitle={'Freight is quoted per shipment. The platform is priced by volume.'} index={1} features={included} /></div>
        <div data-slot="template-section" data-backdrop="dot-field">
          <DotField />
          <CtaEmail title={'Rates move. We tell you first.'} subtitle={'A weekly note on freight rates and port delays.'} placeholder={'you@company.com'} button={'Subscribe'} />
        </div>
        <div data-slot="template-section"><FooterColumns brand={'Meridian Freight'} columns={footer} tagline={'Shipping you can see.'} legal={'© 2026 Meridian Freight Ltd.'} /></div>
      </main>
    </div>
  )
}
