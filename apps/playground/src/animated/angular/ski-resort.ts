// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { EventsList } from '@registry/angular/events-list'
import { PricingCompare } from '@registry/angular/pricing-compare'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { ContactSplit } from '@registry/angular/contact-split'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { SnowGlobe } from '@registry-pro/angular/snow-globe'
import { compare, footer, lessons, menus, reviews, slopes, tiers, ways, themeStyle } from '../template-content/ski-resort'

// Ski resort: Whitepeak, a family-run ski resort: snow swirling in a globe behind the hero, the mountain and the school, lessons with places left, passes compared, reviews and a contact half.
@Component({
  selector: 'demo-ski-resort',
  imports: [NavbarMega, HeroCentered, FeaturesAlternating, EventsList, PricingCompare, ReviewsSummary, ContactSplit, FooterNewsletter, SnowGlobe],
  template: `
    <div data-slot="template-page">
      <main data-template="ski-resort" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'Whitepeak'" [menus]="menus" [links]="['Snow report', 'Passes']" [cta]="'Book your week'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="snow-globe">
          <us-snow-globe [speed]="0.5"></us-snow-globe>
          <us-hero-centered [badge]="'142 cm on top · all lifts open'" [title]="'A mountain with room to ski'" [subtitle]="'Sixty-four kilometres, capped lift passes and a ski school where most kids ski the blue by Friday.'" [primary]="'Book your week'" [secondary]="'Today’s snow report'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-alternating [heading]="'The mountain and the school'" [items]="slopes"></us-features-alternating></div>
        <div data-slot="template-section"><us-events-list [heading]="'Lessons with space'" [subheading]="'Groups of six, the same instructor all week.'" [events]="lessons"></us-events-list></div>
        <div data-slot="template-section"><us-pricing-compare [title]="'Lift passes'" [plans]="tiers" [rows]="compare"></us-pricing-compare></div>
        <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'Families say'"></us-reviews-summary></div>
        <div data-slot="template-section"><us-contact-split [heading]="'Plan your week'" [subheading]="'We help with lessons, hire and where to stay.'" [ways]="ways" [city]="'Tyrol'" [topics]="['A week', 'Ski school', 'Groups', 'Something else']"></us-contact-split></div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Whitepeak'" [tagline]="'A mountain with room to ski.'" [columns]="footer" [note]="'Tyrol, Austria'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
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
