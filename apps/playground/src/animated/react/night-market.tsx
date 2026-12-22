/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { CtaCountdown } from '@registry/react/cta-countdown'
import { EventsList } from '@registry/react/events-list'
import { FeaturesGrid } from '@registry/react/features-grid'
import { TeamMembers } from '@registry/react/team-members'
import { FaqSplit } from '@registry/react/faq-split'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { Lanterns } from '@registry/react/lanterns'
import { Fireflies } from '@registry/react/fireflies'
import { faqs, footer, nav, nights, stalls, traders, theme } from '../template-content/night-market'

// Night market: Lantern Row, a monthly night market by the canal: lanterns rising behind the hero, a countdown to the next night, dates, what is on, the traders and fireflies over the footer.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="night-market" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Lantern Row'} links={nav} value={'nights'} cta={'Next night'} /></div>
        <div data-slot="template-section" data-backdrop="lanterns">
          <Lanterns speed={0.6} />
          <HeroCentered badge={'Free entry · first Saturday of every month'} title={'Two thousand lanterns and forty kitchens'} subtitle={'Dumplings, live brass and lanterns along the canal, from five till eleven. Bring friends, bring the dog, bring cash for the churro van.'} primary={'Plan your night'} secondary={'Trade with us'} />
        </div>
        <div data-slot="template-section"><CtaCountdown title={'The lanterns go up in'} subtitle={'Lunar New Year night, Canal Yard.'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} button={'Add to calendar'} /></div>
        <div data-slot="template-section"><EventsList heading={'Coming nights'} subheading={'Plus workshops to make your own lantern.'} events={nights} /></div>
        <div data-slot="template-section"><FeaturesGrid title={'What is on'} subtitle={'Every night, rain or shine.'} items={stalls} /></div>
        <div data-slot="template-section"><TeamMembers heading={'Meet the traders'} subheading={'Tap a card to see their stall.'} people={traders} /></div>
        <div data-slot="template-section"><FaqSplit title={'Before you come'} subtitle={'Anything else: hello@lanternrow.co'} items={faqs} /></div>
        <div data-slot="template-section" data-backdrop="fireflies">
          <Fireflies />
          <FooterNewsletter brand={'Lantern Row'} tagline={'A night market by the canal.'} columns={footer} note={'Manchester'} heading={'Know the next night first'} text={'Dates, new traders and the brass band’s set times. One email a month.'} placeholder={'you@example.com'} />
        </div>
      </main>
    </div>
  )
}
