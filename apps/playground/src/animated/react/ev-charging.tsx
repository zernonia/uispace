/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroApp } from '@registry/react/hero-app'
import { StatsCounters } from '@registry/react/stats-counters'
import { FeaturesScroll } from '@registry/react/features-scroll'
import { FeaturesCompare } from '@registry/react/features-compare'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { CtaDownload } from '@registry/react/cta-download'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { PlasmaBall } from '@registry-pro/react/plasma-ball'
import { LiquidChrome } from '@registry-pro/react/liquid-chrome'
import { footer, numbers, plans, platforms, screens, story, versus, theme } from '../template-content/ev-charging'

// EV charging: Volta, fast charging along the motorways: an app hero on a crackling plasma ball, numbers, the trip told as you scroll, a comparison, plans and a download over liquid chrome.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="ev-charging" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Volta'} links={[{ id: 'charge', label: 'Charge' }, { id: 'hubs', label: 'Hubs' }, { id: 'fleet', label: 'Fleet' }]} value={'charge'} cta={'Get the app'} /></div>
        <div data-slot="template-section" data-backdrop="plasma-ball">
          <PlasmaBall speed={0.6} />
          <HeroApp heading={'Eighty percent before your coffee'} screens={screens} subheading={'350 kW chargers every forty miles on the motorway, with roofs, toilets and plug-and-charge. They work, 99.4% of the time.'} rating={'4.8 from 22,000 drivers'} />
        </div>
        <div data-slot="template-section"><StatsCounters items={numbers} heading={'The network today'} subtitle={'Live from 412 hubs.'} /></div>
        <div data-slot="template-section"><FeaturesScroll heading={'Plan, plug, go'} items={story} subheading={'Scroll through a trip to Edinburgh.'} /></div>
        <div data-slot="template-section"><FeaturesCompare heading={'Charging that just works'} rows={versus} subheading={'Volta against the average public network.'} us={'Volta'} them={'Others'} /></div>
        <div data-slot="template-section"><PricingToggle title={'Pay as you go, or save'} plans={plans} subtitle={'Membership pays for itself in two charges.'} /></div>
        <div data-slot="template-section" data-backdrop="liquid-chrome">
          <LiquidChrome speed={0.5} />
          <CtaDownload heading={'Your car, recognised at the bay'} platforms={platforms} subheading={'Set up plug and charge once; never tap a screen again.'} app={'Volta'} version={'4.6'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Volta'} columns={footer} tagline={'Fast charging that works.'} note={'Powered by wind and sun'} /></div>
      </main>
    </div>
  )
}
