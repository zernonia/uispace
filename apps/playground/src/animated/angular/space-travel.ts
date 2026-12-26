// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroCentered } from '@registry/angular/hero-centered'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { EventsList } from '@registry/angular/events-list'
import { TestimonialsCarousel } from '@registry/angular/testimonials-carousel'
import { PricingCompare } from '@registry/angular/pricing-compare'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { FooterColumns } from '@registry/angular/footer-columns'
import { BlackHole } from '@registry-pro/angular/black-hole'
import { Starfield } from '@registry/angular/starfield'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, themeStyle } from '../template-content/space-travel'

// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
@Component({
  selector: 'demo-space-travel',
  imports: [NavbarMega, HeroCentered, StatsCounters, FeaturesAlternating, EventsList, TestimonialsCarousel, PricingCompare, CtaCountdown, FooterColumns, BlackHole, Starfield],
  template: `
    <div data-slot="template-page">
      <main data-template="space-travel" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'ORBITAL'" [menus]="menus" [links]="['Safety', 'Crew']" [cta]="'Reserve a seat'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="black-hole">
          <us-black-hole [speed]="0.6"></us-black-hole>
          <us-hero-centered [title]="'The view is worth the training'" [badge]="'Flight 31 boards in January'" [subtitle]="'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.'" [primary]="'Reserve a seat'" [secondary]="'Watch flight 30'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-stats-counters [items]="numbers" [heading]="'Flown, and home safe'" [subtitle]="'Every number since our first flight in 2024.'"></us-stats-counters></div>
        <div data-slot="template-section"><us-features-alternating [items]="journey" [heading]="'Your flight, start to splashdown'"></us-features-alternating></div>
        <div data-slot="template-section"><us-events-list [heading]="'Next launches'" [events]="launches" [subheading]="'Seats are released three months out. Some go fast.'"></us-events-list></div>
        <div data-slot="template-section"><us-testimonials-carousel [items]="voices" [heading]="'From the window seat'"></us-testimonials-carousel></div>
        <div data-slot="template-section"><us-pricing-compare [title]="'Choose your trip'" [plans]="tiers" [rows]="compare"></us-pricing-compare></div>
        <div data-slot="template-section" data-backdrop="starfield">
          <us-starfield></us-starfield>
          <us-cta-countdown [title]="'Flight 31 lifts off in'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [subtitle]="'Watch it live from the pad, or from the window.'" [button]="'Get a reminder'"></us-cta-countdown>
        </div>
        <div data-slot="template-section"><us-footer-columns [brand]="'ORBITAL'" [columns]="footer" [tagline]="'Seats to space, with a window.'" [legal]="'© 2026 Orbital Flight Co. Licensed by the FAA and ESA.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly compare = compare
  protected readonly footer = footer
  protected readonly journey = journey
  protected readonly launches = launches
  protected readonly menus = menus
  protected readonly numbers = numbers
  protected readonly tiers = tiers
  protected readonly voices = voices
  protected readonly themeStyle = themeStyle
}
