// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { CtaCountdown } from '@registry/angular/cta-countdown'
import { EventsList } from '@registry/angular/events-list'
import { FeaturesGrid } from '@registry/angular/features-grid'
import { TeamMembers } from '@registry/angular/team-members'
import { FaqSplit } from '@registry/angular/faq-split'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Lanterns } from '@registry/angular/lanterns'
import { Fireflies } from '@registry/angular/fireflies'
import { faqs, footer, nav, nights, stalls, traders, themeStyle } from '../template-content/night-market'

// Night market: Lantern Row, a monthly night market by the canal: lanterns rising behind the hero, a countdown to the next night, dates, what is on, the traders and fireflies over the footer.
@Component({
  selector: 'demo-night-market',
  imports: [Navbar, HeroCentered, CtaCountdown, EventsList, FeaturesGrid, TeamMembers, FaqSplit, FooterNewsletter, Lanterns, Fireflies],
  template: `
    <div data-slot="template-page">
      <main data-template="night-market" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Lantern Row'" [links]="nav" [value]="'nights'" [cta]="'Next night'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="lanterns">
          <us-lanterns [speed]="0.6"></us-lanterns>
          <us-hero-centered [title]="'Two thousand lanterns and forty kitchens'" [badge]="'Free entry · first Saturday of every month'" [subtitle]="'Dumplings, live brass and lanterns along the canal, from five till eleven. Bring friends, bring the dog, bring cash for the churro van.'" [primary]="'Plan your night'" [secondary]="'Trade with us'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-cta-countdown [title]="'The lanterns go up in'" [until]="Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4" [subtitle]="'Lunar New Year night, Canal Yard.'" [button]="'Add to calendar'"></us-cta-countdown></div>
        <div data-slot="template-section"><us-events-list [heading]="'Coming nights'" [events]="nights" [subheading]="'Plus workshops to make your own lantern.'"></us-events-list></div>
        <div data-slot="template-section"><us-features-grid [title]="'What is on'" [items]="stalls" [subtitle]="'Every night, rain or shine.'"></us-features-grid></div>
        <div data-slot="template-section"><us-team-members [heading]="'Meet the traders'" [people]="traders" [subheading]="'Tap a card to see their stall.'"></us-team-members></div>
        <div data-slot="template-section"><us-faq-split [title]="'Before you come'" [items]="faqs" [subtitle]="'Anything else: hello@lanternrow.co'"></us-faq-split></div>
        <div data-slot="template-section" data-backdrop="fireflies">
          <us-fireflies></us-fireflies>
          <us-footer-newsletter [brand]="'Lantern Row'" [columns]="footer" [tagline]="'A night market by the canal.'" [note]="'Manchester'" [heading]="'Know the next night first'" [text]="'Dates, new traders and the brass band’s set times. One email a month.'" [placeholder]="'you@example.com'"></us-footer-newsletter>
        </div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly nights = nights
  protected readonly stalls = stalls
  protected readonly traders = traders
  protected readonly themeStyle = themeStyle
}
