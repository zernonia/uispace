import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { EventsList } from './components/uispace/events-list'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Lighthouse } from './components/uispace-pro/lighthouse'
import { WaveLines } from './components/uispace/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, themeStyle } from './content'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
@Component({
  selector: 'app-coastal-hotel',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterNewsletter, Lighthouse, WaveLines],
  template: `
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
