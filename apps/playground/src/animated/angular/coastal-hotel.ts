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
import { WaveLines } from '@registry-pro/angular/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, themeStyle } from '../template-content/coastal-hotel'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
@Component({
  selector: 'demo-coastal-hotel',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterNewsletter, Lighthouse, WaveLines],
  template: `
    <div data-slot="template-page">
      <main data-template="coastal-hotel" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Beacon House'" [links]="nav" [value]="'rooms'" [cta]="'Book a stay'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="lighthouse">
          <uv-lighthouse [speed]="0.5"></uv-lighthouse>
          <uv-hero-centered [badge]="'Storm season, from £180 a night'" [title]="'Sleep where the keepers slept'" [subtitle]="'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.'" [primary]="'Book a stay'" [secondary]="'See the rooms'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-features-alternating [heading]="'Rooms and the long table'" [items]="rooms"></uv-features-alternating></div>
        <div data-slot="template-section"><uv-events-list [heading]="'Stays to book'" [subheading]="'Small, seasonal and slightly wild.'" [events]="stays"></uv-events-list></div>
        <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'From the guest book'"></uv-reviews-summary></div>
        <div data-slot="template-section"><uv-contact-split [heading]="'Ask us anything'" [subheading]="'Dogs, dietary needs, the road in: we reply the same day.'" [ways]="ways" [city]="'Penwith'" [topics]="['A stay', 'Dinner', 'Exclusive hire', 'Something else']"></uv-contact-split></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <uv-wave-lines></uv-wave-lines>
          <uv-footer-newsletter [brand]="'Beacon House'" [tagline]="'Six rooms by the light.'" [columns]="footer" [note]="'Penwith Point, Cornwall'"></uv-footer-newsletter>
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
