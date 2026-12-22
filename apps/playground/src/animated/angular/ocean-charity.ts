// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesSteps } from '@registry/angular/features-steps'
import { EventsList } from '@registry/angular/events-list'
import { TeamGrid } from '@registry/angular/team-grid'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Ocean } from '@registry-pro/angular/ocean'
import { Jellyfish } from '@registry-pro/angular/jellyfish'
import { cleanups, crew, footer, how, impact, nav, themeStyle } from '../template-content/ocean-charity'

// Ocean charity: Tidewater, saving reefs and beaches: a sea-blue page that opens on rolling ocean, impact numbers counting up, three steps, clean-ups to join, the team and a call to give over drifting jellyfish.
@Component({
  selector: 'demo-ocean-charity',
  imports: [Navbar, HeroCentered, StatsCounters, FeaturesSteps, EventsList, TeamGrid, CtaBanner, FooterNewsletter, Ocean, Jellyfish],
  template: `
    <div data-slot="template-page">
      <main data-template="ocean-charity" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Tidewater'" [links]="nav" [value]="'work'" [cta]="'Donate'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="ocean">
          <us-ocean [speed]="0.6"></us-ocean>
          <us-hero-centered [badge]="'1,840 tonnes of plastic out of the sea'" [title]="'The ocean is worth the weekend'" [subtitle]="'Tidewater cleans beaches, replants reefs and helps fishing towns protect their own water. Ninety-one pence of every pound goes to the sea.'" [primary]="'Give monthly'" [secondary]="'Join a clean-up'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-stats-counters [heading]="'This year, together'" [subtitle]="'Counted by volunteers, checked by scientists.'" [items]="impact"></us-stats-counters></div>
        <div data-slot="template-section"><us-features-steps [title]="'How we work'" [subtitle]="'Three things, every week, in nine countries.'" [items]="how"></us-features-steps></div>
        <div data-slot="template-section"><us-events-list [heading]="'Join a clean-up'" [subheading]="'Gloves, bags and tea provided.'" [events]="cleanups"></us-events-list></div>
        <div data-slot="template-section"><us-team-grid [title]="'The crew'" [subtitle]="'Twelve staff and twelve thousand volunteers.'" [members]="crew"></us-team-grid></div>
        <div data-slot="template-section" data-backdrop="jellyfish">
          <us-jellyfish></us-jellyfish>
          <us-cta-banner [title]="'Ten pounds a month replants a square metre of reef'" [subtitle]="'Cancel any time. We send a photo of your reef every spring.'" [primary]="'Give monthly'" [secondary]="'Give once'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Tidewater'" [tagline]="'For the sea.'" [columns]="footer" [note]="'Registered charity in England and Wales'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly cleanups = cleanups
  protected readonly crew = crew
  protected readonly footer = footer
  protected readonly how = how
  protected readonly impact = impact
  protected readonly nav = nav
  protected readonly themeStyle = themeStyle
}
