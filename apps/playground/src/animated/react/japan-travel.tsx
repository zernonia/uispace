/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { EventsList } from '@registry/react/events-list'
import { ReviewsSummary } from '@registry/react/reviews-summary'
import { ContactSplit } from '@registry/react/contact-split'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { ToriiDusk } from '@registry-pro/react/torii-dusk'
import { Sakura } from '@registry/react/sakura'
import { days, departures, footer, nav, reviews, ways, theme } from '../template-content/japan-travel'

// Travel journeys: Kumo, small-group journeys through Japan: a serif page that opens on a torii gate at dusk, days told in alternating rows, departures with seats left, reviews, a contact half with a map and cherry blossom falling behind the footer.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="japan-travel" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Kumo'} links={nav} value={'journeys'} cta={'Plan a journey'} /></div>
        <div data-slot="template-section" data-backdrop="torii-dusk">
          <ToriiDusk speed={0.6} />
          <HeroCentered badge={'Spring 2027 departures open'} title={'Japan, slowly, with people who live there'} subtitle={'Ten travellers, two guides, no coaches. Temples at dawn, the old post road on foot and nights in family-run ryokan.'} primary={'See journeys'} secondary={'Read the journal'} />
        </div>
        <div data-slot="template-section"><FeaturesAlternating heading={'A few of the days'} items={days} /></div>
        <div data-slot="template-section"><EventsList heading={'Departures'} subheading={'Small groups, so seats go. Private trips any time.'} events={departures} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From our travellers'} /></div>
        <div data-slot="template-section"><ContactSplit heading={'Plan with a guide'} subheading={'Tell us when and what you love. A guide in Kyoto writes back within a day.'} ways={ways} city={'Kyoto'} topics={['A journey', 'Private trip', 'Press', 'Other']} /></div>
        <div data-slot="template-section" data-backdrop="sakura">
          <Sakura />
          <FooterNewsletter brand={'Kumo'} tagline={'Japan, slowly.'} columns={footer} note={'Kyoto and London'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
        </div>
      </main>
    </div>
  )
}
