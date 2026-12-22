// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { EventsList } from '@registry/angular/events-list'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { ToriiDusk } from '@registry-pro/angular/torii-dusk'
import { Sakura } from '@registry/angular/sakura'
import { days, departures, footer, nav, reviews, ways, themeStyle } from '../template-content/japan-travel'

// Travel journeys: Kumo, small-group journeys through Japan: a serif page that opens on a torii gate at dusk, days told in alternating rows, departures with seats left, reviews, a contact half with a map and cherry blossom falling behind the footer.
@Component({
  selector: 'demo-japan-travel',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterNewsletter, ToriiDusk, Sakura],
  template: `
    <div data-slot="template-page">
      <main data-template="japan-travel" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Kumo'" [links]="nav" [value]="'journeys'" [cta]="'Plan a journey'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="torii-dusk">
          <us-torii-dusk [speed]="0.6"></us-torii-dusk>
          <us-hero-centered [badge]="'Spring 2027 departures open'" [title]="'Japan, slowly, with people who live there'" [subtitle]="'Ten travellers, two guides, no coaches. Temples at dawn, the old post road on foot and nights in family-run ryokan.'" [primary]="'See journeys'" [secondary]="'Read the journal'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-alternating [heading]="'A few of the days'" [items]="days"></us-features-alternating></div>
        <div data-slot="template-section"><us-events-list [heading]="'Departures'" [subheading]="'Small groups, so seats go. Private trips any time.'" [events]="departures"></us-events-list></div>
        <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'From our travellers'"></us-reviews-summary></div>
        <div data-slot="template-section"><us-contact-split [heading]="'Plan with a guide'" [subheading]="'Tell us when and what you love. A guide in Kyoto writes back within a day.'" [ways]="ways" [city]="'Kyoto'" [topics]="['A journey', 'Private trip', 'Press', 'Other']"></us-contact-split></div>
        <div data-slot="template-section" data-backdrop="sakura">
          <us-sakura></us-sakura>
          <us-footer-newsletter [brand]="'Kumo'" [tagline]="'Japan, slowly.'" [columns]="footer" [note]="'Kyoto and London'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter>
        </div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly days = days
  protected readonly departures = departures
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
