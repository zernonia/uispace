// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { EventsList } from '@registry/angular/events-list'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Lighthouse } from '@registry-pro/angular/lighthouse'
import { WaveLines } from '@registry/angular/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, themeStyle } from '../template-content/coastal-hotel'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
@Component({
  selector: 'demo-coastal-hotel',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterNewsletter, Lighthouse, WaveLines],
  template: `
    <div data-slot="template-page">
      <main data-template="coastal-hotel" data-us-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Beacon House'" [links]="nav" [value]="'rooms'" [cta]="'Book a stay'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="lighthouse">
          <us-lighthouse [speed]="0.5"></us-lighthouse>
          <us-hero-centered [badge]="'Storm season, from £180 a night'" [title]="'Sleep where the keepers slept'" [subtitle]="'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.'" [primary]="'Book a stay'" [secondary]="'See the rooms'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-alternating [heading]="'Rooms and the long table'" [items]="rooms"></us-features-alternating></div>
        <div data-slot="template-section"><us-events-list [heading]="'Stays to book'" [subheading]="'Small, seasonal and slightly wild.'" [events]="stays"></us-events-list></div>
        <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'From the guest book'"></us-reviews-summary></div>
        <div data-slot="template-section"><us-contact-split [heading]="'Ask us anything'" [subheading]="'Dogs, dietary needs, the road in: we reply the same day.'" [ways]="ways" [city]="'Penwith'" [topics]="['A stay', 'Dinner', 'Exclusive hire', 'Something else']"></us-contact-split></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <us-wave-lines></us-wave-lines>
          <us-footer-newsletter [brand]="'Beacon House'" [tagline]="'Six rooms by the light.'" [columns]="footer" [note]="'Penwith Point, Cornwall'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter>
        </div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly rooms = rooms
  protected readonly stays = stays
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
