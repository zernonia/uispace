import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { StatsCounters } from './components/uiverse/stats-counters'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { EventsList } from './components/uiverse/events-list'
import { TestimonialsCarousel } from './components/uiverse/testimonials-carousel'
import { PricingCompare } from './components/uiverse/pricing-compare'
import { CtaCountdown } from './components/uiverse/cta-countdown'
import { FooterColumns } from './components/uiverse/footer-columns'
import { BlackHole } from './components/uiverse-pro/black-hole'
import { Starfield } from './components/uiverse-pro/starfield'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, theme } from './content'

// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
export function SpaceTravelPage() {
  return (
    <main data-template="space-travel" data-uv-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><NavbarMega brand={'ORBITAL'} menus={menus} links={['Safety', 'Crew']} cta={'Reserve a seat'} /></div>
      <div data-slot="template-section" data-backdrop="black-hole">
        <BlackHole speed={0.6} />
        <HeroCentered badge={'Flight 31 boards in January'} title={'The view is worth the training'} subtitle={'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.'} primary={'Reserve a seat'} secondary={'Watch flight 30'} />
      </div>
      <div data-slot="template-section"><StatsCounters heading={'Flown, and home safe'} subtitle={'Every number since our first flight in 2024.'} items={numbers} /></div>
      <div data-slot="template-section"><FeaturesAlternating heading={'Your flight, start to splashdown'} items={journey} /></div>
      <div data-slot="template-section"><EventsList heading={'Next launches'} subheading={'Seats are released three months out. Some go fast.'} events={launches} /></div>
      <div data-slot="template-section"><TestimonialsCarousel heading={'From the window seat'} items={voices} /></div>
      <div data-slot="template-section"><PricingCompare title={'Choose your trip'} plans={tiers} rows={compare} /></div>
      <div data-slot="template-section" data-backdrop="starfield">
        <Starfield />
        <CtaCountdown title={'Flight 31 lifts off in'} subtitle={'Watch it live from the pad, or from the window.'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} button={'Get a reminder'} />
      </div>
      <div data-slot="template-section"><FooterColumns brand={'ORBITAL'} tagline={'Seats to space, with a window.'} columns={footer} legal={'© 2026 Orbital Flight Co. Licensed by the FAA and ESA.'} /></div>
    </main>
  )
}
