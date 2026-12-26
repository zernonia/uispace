/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroCentered } from '@registry/react/hero-centered'
import { StatsCounters } from '@registry/react/stats-counters'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { EventsList } from '@registry/react/events-list'
import { TestimonialsCarousel } from '@registry/react/testimonials-carousel'
import { PricingCompare } from '@registry/react/pricing-compare'
import { CtaCountdown } from '@registry/react/cta-countdown'
import { FooterColumns } from '@registry/react/footer-columns'
import { BlackHole } from '@registry-pro/react/black-hole'
import { Starfield } from '@registry/react/starfield'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, theme } from '../template-content/space-travel'

// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
export function Example() {
  return (
    <div data-slot="template-page">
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
    </div>
  )
}
