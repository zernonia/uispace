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
      <main data-template="planetarium" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Orrery'" [links]="nav" [value]="'shows'" [cta]="'Book tickets'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="orrery">
          <uv-orrery [speed]="0.5"></uv-orrery>
          <uv-hero-centered [badge]="'Open late every Friday'" [title]="'The whole sky, under one roof'" [subtitle]="'Live shows in a twenty-one-metre dome, a brass solar system three storeys tall and telescopes on the roof.'" [primary]="'See tonight’s shows'" [secondary]="'Plan a visit'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-events-list [heading]="'Shows this week'" [subheading]="'Relaxed sessions every Sunday morning.'" [events]="shows"></uv-events-list></div>
        <div data-slot="template-section"><uv-features-alternating [heading]="'Inside the building'" [items]="exhibits"></uv-features-alternating></div>
        <div data-slot="template-section"><uv-team-grid [title]="'Under the dome'" [subtitle]="'The people who run the sky.'" [members]="team"></uv-team-grid></div>
        <div data-slot="template-section"><uv-pricing-compare [title]="'Become a member'" [plans]="tiers" [rows]="compare"></uv-pricing-compare></div>
        <div data-slot="template-section" data-backdrop="ringed-planet">
          <uv-ringed-planet [speed]="0.5"></uv-ringed-planet>
          <uv-cta-countdown [title]="'Saturn is at its best in'" [subtitle]="'Roof telescopes open for members first.'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [button]="'Get a reminder'"></uv-cta-countdown>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Orrery'" [tagline]="'The city’s planetarium since 1891.'" [columns]="footer" [legal]="'© 2026 Orrery Trust. Registered charity 1180412.'"></uv-footer-columns></div>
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
