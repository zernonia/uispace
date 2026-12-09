import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { EventsList } from './components/uiverse/events-list'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { ContactSplit } from './components/uiverse/contact-split'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { Lighthouse } from './components/uiverse-pro/lighthouse'
import { WaveLines } from './components/uiverse-pro/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, themeStyle } from './content'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
@Component({
  selector: 'app-coastal-hotel',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterNewsletter, Lighthouse, WaveLines],
  template: `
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
  `,
})
export class CoastalHotelPage {
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly rooms = rooms
  protected readonly stays = stays
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
