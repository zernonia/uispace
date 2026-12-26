import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroCentered } from './components/uispace/hero-centered'
import { StatsCounters } from './components/uispace/stats-counters'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { EventsList } from './components/uispace/events-list'
import { TestimonialsCarousel } from './components/uispace/testimonials-carousel'
import { PricingCompare } from './components/uispace/pricing-compare'
import { CtaCountdown } from './components/uispace/cta-countdown'
import { FooterColumns } from './components/uispace/footer-columns'
import { BlackHole } from './components/uispace-pro/black-hole'
import { Starfield } from './components/uispace/starfield'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, theme } from './content'

// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
export function SpaceTravelPage() {
  return (
    <main data-template="space-travel" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><NavbarMega brand={'ORBITAL'} menus={menus} links={['Safety', 'Crew']} cta={'Reserve a seat'} /></div>
      <div data-slot="template-section" data-backdrop="black-hole">
        <BlackHole speed={0.6} />
        <HeroCentered title={'The view is worth the training'} badge={'Flight 31 boards in January'} subtitle={'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.'} primary={'Reserve a seat'} secondary={'Watch flight 30'} />
      </div>
      <div data-slot="template-section"><StatsCounters items={numbers} heading={'Flown, and home safe'} subtitle={'Every number since our first flight in 2024.'} /></div>
      <div data-slot="template-section"><FeaturesAlternating items={journey} heading={'Your flight, start to splashdown'} /></div>
      <div data-slot="template-section"><EventsList heading={'Next launches'} events={launches} subheading={'Seats are released three months out. Some go fast.'} /></div>
      <div data-slot="template-section"><TestimonialsCarousel items={voices} heading={'From the window seat'} /></div>
      <div data-slot="template-section"><PricingCompare title={'Choose your trip'} plans={tiers} rows={compare} /></div>
      <div data-slot="template-section" data-backdrop="starfield">
        <Starfield />
        <CtaCountdown title={'Flight 31 lifts off in'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} subtitle={'Watch it live from the pad, or from the window.'} button={'Get a reminder'} />
      </div>
      <div data-slot="template-section"><FooterColumns brand={'ORBITAL'} columns={footer} tagline={'Seats to space, with a window.'} legal={'© 2026 Orbital Flight Co. Licensed by the FAA and ESA.'} /></div>
    </main>
  )
}
