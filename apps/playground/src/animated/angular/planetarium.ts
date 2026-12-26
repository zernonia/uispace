// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { EventsList } from '@registry/angular/events-list'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { TeamGrid } from '@registry/angular/team-grid'
import { PricingCompare } from '@registry/angular/pricing-compare'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { FooterColumns } from '@registry/angular/footer-columns'
import { Orrery } from '@registry-pro/angular/orrery'
import { RingedPlanet } from '@registry-pro/angular/ringed-planet'
import { compare, exhibits, footer, nav, shows, team, tiers, themeStyle } from '../template-content/planetarium'

// Planetarium: Orrery, a city planetarium: a brass orrery turning behind the hero, tonight’s shows, the exhibits, the people under the dome, memberships compared and a countdown beside a ringed planet.
@Component({
  selector: 'demo-planetarium',
  imports: [Navbar, HeroCentered, EventsList, FeaturesAlternating, TeamGrid, PricingCompare, CtaCountdown, FooterColumns, Orrery, RingedPlanet],
  template: `
    <div data-slot="template-page">
      <main data-template="planetarium" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Orrery'" [links]="nav" [value]="'shows'" [cta]="'Book tickets'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="orrery">
          <us-orrery [speed]="0.5"></us-orrery>
          <us-hero-centered [title]="'The whole sky, under one roof'" [badge]="'Open late every Friday'" [subtitle]="'Live shows in a twenty-one-metre dome, a brass solar system three storeys tall and telescopes on the roof.'" [primary]="'See tonight’s shows'" [secondary]="'Plan a visit'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-events-list [heading]="'Shows this week'" [events]="shows" [subheading]="'Relaxed sessions every Sunday morning.'"></us-events-list></div>
        <div data-slot="template-section"><us-features-alternating [items]="exhibits" [heading]="'Inside the building'"></us-features-alternating></div>
        <div data-slot="template-section"><us-team-grid [title]="'Under the dome'" [members]="team" [subtitle]="'The people who run the sky.'"></us-team-grid></div>
        <div data-slot="template-section"><us-pricing-compare [title]="'Become a member'" [plans]="tiers" [rows]="compare"></us-pricing-compare></div>
        <div data-slot="template-section" data-backdrop="ringed-planet">
          <us-ringed-planet [speed]="0.5"></us-ringed-planet>
          <us-cta-countdown [title]="'Saturn is at its best in'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [subtitle]="'Roof telescopes open for members first.'" [button]="'Get a reminder'"></us-cta-countdown>
        </div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Orrery'" [columns]="footer" [tagline]="'The city’s planetarium since 1891.'" [legal]="'© 2026 Orrery Trust. Registered charity 1180412.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly compare = compare
  protected readonly exhibits = exhibits
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly shows = shows
  protected readonly team = team
  protected readonly tiers = tiers
  protected readonly themeStyle = themeStyle
}
