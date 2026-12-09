import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { EventsList } from './components/uiverse/events-list'
import { PricingCompare } from './components/uiverse/pricing-compare'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { ContactSplit } from './components/uiverse/contact-split'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { SnowGlobe } from './components/uiverse-pro/snow-globe'
import { compare, footer, lessons, menus, reviews, slopes, tiers, ways, themeStyle } from './content'

// Ski resort: Whitepeak, a family-run ski resort: snow swirling in a globe behind the hero, the mountain and the school, lessons with places left, passes compared, reviews and a contact half.
@Component({
  selector: 'app-ski-resort',
  imports: [NavbarMega, HeroCentered, FeaturesAlternating, EventsList, PricingCompare, ReviewsSummary, ContactSplit, FooterNewsletter, SnowGlobe],
  template: `
    <main data-template="ski-resort" data-uv-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar-mega [brand]="'Whitepeak'" [menus]="menus" [links]="['Snow report', 'Passes']" [cta]="'Book your week'"></uv-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="snow-globe">
        <uv-snow-globe [speed]="0.5"></uv-snow-globe>
        <uv-hero-centered [badge]="'142 cm on top · all lifts open'" [title]="'A mountain with room to ski'" [subtitle]="'Sixty-four kilometres, capped lift passes and a ski school where most kids ski the blue by Friday.'" [primary]="'Book your week'" [secondary]="'Today’s snow report'"></uv-hero-centered>
      </div>
      <div data-slot="template-section"><uv-features-alternating [heading]="'The mountain and the school'" [items]="slopes"></uv-features-alternating></div>
      <div data-slot="template-section"><uv-events-list [heading]="'Lessons with space'" [subheading]="'Groups of six, the same instructor all week.'" [events]="lessons"></uv-events-list></div>
      <div data-slot="template-section"><uv-pricing-compare [title]="'Lift passes'" [plans]="tiers" [rows]="compare"></uv-pricing-compare></div>
      <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'Families say'"></uv-reviews-summary></div>
      <div data-slot="template-section"><uv-contact-split [heading]="'Plan your week'" [subheading]="'We help with lessons, hire and where to stay.'" [ways]="ways" [city]="'Tyrol'" [topics]="['A week', 'Ski school', 'Groups', 'Something else']"></uv-contact-split></div>
      <div data-slot="template-section"><uv-footer-newsletter [brand]="'Whitepeak'" [tagline]="'A mountain with room to ski.'" [columns]="footer" [note]="'Tyrol, Austria'"></uv-footer-newsletter></div>
    </main>
  `,
})
export class SkiResortPage {
  protected readonly compare = compare
  protected readonly footer = footer
  protected readonly lessons = lessons
  protected readonly menus = menus
  protected readonly reviews = reviews
  protected readonly slopes = slopes
  protected readonly tiers = tiers
  protected readonly ways = ways
  protected readonly themeStyle = themeStyle
}
