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
import { Starfield } from '@registry-pro/angular/starfield'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, themeStyle } from '../template-content/space-travel'

// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
@Component({
  selector: 'demo-space-travel',
  imports: [NavbarMega, HeroCentered, StatsCounters, FeaturesAlternating, EventsList, TestimonialsCarousel, PricingCompare, CtaCountdown, FooterColumns, BlackHole, Starfield],
  template: `
    <div data-slot="template-page">
      <main data-template="space-travel" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'ORBITAL'" [menus]="menus" [links]="['Safety', 'Crew']" [cta]="'Reserve a seat'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="black-hole">
          <uv-black-hole [speed]="0.6"></uv-black-hole>
          <uv-hero-centered [badge]="'Flight 31 boards in January'" [title]="'The view is worth the training'" [subtitle]="'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.'" [primary]="'Reserve a seat'" [secondary]="'Watch flight 30'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-stats-counters [heading]="'Flown, and home safe'" [subtitle]="'Every number since our first flight in 2024.'" [items]="numbers"></uv-stats-counters></div>
        <div data-slot="template-section"><uv-features-alternating [heading]="'Your flight, start to splashdown'" [items]="journey"></uv-features-alternating></div>
        <div data-slot="template-section"><uv-events-list [heading]="'Next launches'" [subheading]="'Seats are released three months out. Some go fast.'" [events]="launches"></uv-events-list></div>
        <div data-slot="template-section"><uv-testimonials-carousel [heading]="'From the window seat'" [items]="voices"></uv-testimonials-carousel></div>
        <div data-slot="template-section"><uv-pricing-compare [title]="'Choose your trip'" [plans]="tiers" [rows]="compare"></uv-pricing-compare></div>
        <div data-slot="template-section" data-backdrop="starfield">
          <uv-starfield></uv-starfield>
          <uv-cta-countdown [title]="'Flight 31 lifts off in'" [subtitle]="'Watch it live from the pad, or from the window.'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [button]="'Get a reminder'"></uv-cta-countdown>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'ORBITAL'" [tagline]="'Seats to space, with a window.'" [columns]="footer" [legal]="'© 2026 Orbital Flight Co. Licensed by the FAA and ESA.'"></uv-footer-columns></div>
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
