import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { CtaCountdown } from './components/uispace/cta-countdown'
import { EventsList } from './components/uispace/events-list'
import { FeaturesGrid } from './components/uispace/features-grid'
import { TeamMembers } from './components/uispace/team-members'
import { FaqSplit } from './components/uispace/faq-split'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Lanterns } from './components/uispace/lanterns'
import { Fireflies } from './components/uispace/fireflies'
import { faqs, footer, nav, nights, stalls, traders, theme } from './content'

// Night market: Lantern Row, a monthly night market by the canal: lanterns rising behind the hero, a countdown to the next night, dates, what is on, the traders and fireflies over the footer.
export function NightMarketPage() {
  return (
    <main data-template="night-market" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'Lantern Row'} links={nav} value={'nights'} cta={'Next night'} /></div>
      <div data-slot="template-section" data-backdrop="lanterns">
        <Lanterns speed={0.6} />
        <HeroCentered title={'Two thousand lanterns and forty kitchens'} badge={'Free entry · first Saturday of every month'} subtitle={'Dumplings, live brass and lanterns along the canal, from five till eleven. Bring friends, bring the dog, bring cash for the churro van.'} primary={'Plan your night'} secondary={'Trade with us'} />
      </div>
      <div data-slot="template-section"><CtaCountdown title={'The lanterns go up in'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} subtitle={'Lunar New Year night, Canal Yard.'} button={'Add to calendar'} /></div>
      <div data-slot="template-section"><EventsList heading={'Coming nights'} events={nights} subheading={'Plus workshops to make your own lantern.'} /></div>
      <div data-slot="template-section"><FeaturesGrid title={'What is on'} items={stalls} subtitle={'Every night, rain or shine.'} /></div>
      <div data-slot="template-section"><TeamMembers heading={'Meet the traders'} people={traders} subheading={'Tap a card to see their stall.'} /></div>
      <div data-slot="template-section"><FaqSplit title={'Before you come'} items={faqs} subtitle={'Anything else: hello@lanternrow.co'} /></div>
      <div data-slot="template-section" data-backdrop="fireflies">
        <Fireflies />
        <FooterNewsletter brand={'Lantern Row'} columns={footer} tagline={'A night market by the canal.'} note={'Manchester'} heading={'Know the next night first'} text={'Dates, new traders and the brass band’s set times. One email a month.'} placeholder={'you@example.com'} />
      </div>
    </main>
  )
}
