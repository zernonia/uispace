import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { LogosCycle } from './components/uiverse/logos-cycle'
import { StatsCounters } from './components/uiverse/stats-counters'
import { FeaturesScroll } from './components/uiverse/features-scroll'
import { CaseStudy } from './components/uiverse/case-study'
import { PricingSlider } from './components/uiverse/pricing-slider'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterColumns } from './components/uiverse/footer-columns'
import { Globe } from './components/uiverse-pro/globe'
import { DotField } from './components/uiverse-pro/dot-field'
import { carriers, footer, included, menus, numbers, results, steps, volume, theme } from './content'

// Freight forwarder: Meridian Freight, shipping with live tracking: a globe turning behind the hero, carriers, numbers that count up, the journey told as you scroll, a customer story, volume pricing and a field of dots.
export function LogisticsPage() {
  return (
    <main data-template="logistics" data-uv-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
      <div data-slot="template-section"><NavbarMega brand={'Meridian'} menus={menus} links={['Pricing', 'Track']} cta={'Get a quote'} /></div>
      <div data-slot="template-section" data-backdrop="globe">
        <Globe speed={0.5} />
        <HeroCentered badge={'Live tracking on every container'} title={'Ship anywhere, and know where it is'} subtitle={'Ocean, air and rail across 142 ports, with customs filed for you and a real person who answers the phone.'} primary={'Get a quote'} secondary={'Track a shipment'} />
      </div>
      <div data-slot="template-section"><LogosCycle heading={'Booking space with'} logos={carriers} /></div>
      <div data-slot="template-section"><StatsCounters heading={'This year on Meridian'} subtitle={'Updated every Monday.'} items={numbers} /></div>
      <div data-slot="template-section"><FeaturesScroll heading={'From quote to quayside'} subheading={'Scroll through a shipment.'} items={steps} /></div>
      <div data-slot="template-section"><CaseStudy company={'Oakleaf Home'} quote={'We ship 900 containers a year from Asia. Meridian cut late deliveries by forty percent and nobody chases paperwork any more.'} author={'Grace Lin'} byline={'Head of supply chain, Oakleaf Home'} metrics={results} hue={220} /></div>
      <div data-slot="template-section"><PricingSlider title={'Platform pricing'} subtitle={'Freight is quoted per shipment. The platform is priced by volume.'} unit={'shipments a year'} stops={volume} index={1} features={included} /></div>
      <div data-slot="template-section" data-backdrop="dot-field">
        <DotField />
        <CtaEmail title={'Rates move. We tell you first.'} subtitle={'A weekly note on freight rates and port delays.'} placeholder={'you@company.com'} button={'Subscribe'} />
      </div>
      <div data-slot="template-section"><FooterColumns brand={'Meridian Freight'} tagline={'Shipping you can see.'} columns={footer} legal={'© 2026 Meridian Freight Ltd.'} /></div>
    </main>
  )
}
