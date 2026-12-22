import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { EventsList } from './components/uispace/events-list'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { ContactSplit } from './components/uispace/contact-split'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { ToriiDusk } from './components/uispace-pro/torii-dusk'
import { Sakura } from './components/uispace/sakura'
import { days, departures, footer, nav, reviews, ways, themeStyle } from './content'

// Travel journeys: Kumo, small-group journeys through Japan: a serif page that opens on a torii gate at dusk, days told in alternating rows, departures with seats left, reviews, a contact half with a map and cherry blossom falling behind the footer.
@Component({
  selector: 'app-japan-travel',
  imports: [Navbar, HeroCentered, FeaturesAlternating, EventsList, ReviewsSummary, ContactSplit, FooterNewsletter, ToriiDusk, Sakura],
  template: `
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
  `,
})
export class JapanTravelPage {
  protected readonly days = days
  protected readonly departures = departures
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
