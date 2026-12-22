// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesAlternating } from '@registry/angular/features-alternating'
import { ProductGrid } from '@registry/angular/product-grid'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { EventsList } from '@registry/angular/events-list'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { GodRays } from '@registry-pro/angular/god-rays'
import { Caustics } from '@registry-pro/angular/caustics'
import { coffees, cuppings, footer, nav, reviews, story, themeStyle } from '../template-content/coffee-roaster'

// Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
@Component({
  selector: 'demo-coffee-roaster',
  imports: [Navbar, HeroCentered, FeaturesAlternating, ProductGrid, ReviewsSummary, EventsList, FooterNewsletter, GodRays, Caustics],
  template: `
    <div data-slot="template-page">
      <main data-template="coffee-roaster" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'Ember & Bean'" [links]="nav" [value]="'shop'" [cta]="'Subscribe'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="god-rays">
          <us-god-rays [speed]="0.6"></us-god-rays>
          <us-hero-centered [badge]="'New crop: Huila, Colombia'" [title]="'Roasted on Tuesday, in your cup by Thursday'" [subtitle]="'Seven farms we visit every harvest, roasted in small batches on a 1962 Probat in Bristol.'" [primary]="'Shop coffee'" [secondary]="'Start a subscription'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-alternating [heading]="'From farm to Thursday'" [items]="story"></us-features-alternating></div>
        <div data-slot="template-section"><us-product-grid [heading]="'The shop'" [subheading]="'Whole bean or ground for your brewer.'" [items]="coffees" [currency]="'GBP'"></us-product-grid></div>
        <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'From our cups to yours'"></us-reviews-summary></div>
        <div data-slot="template-section"><us-events-list [heading]="'Come and taste'" [subheading]="'Cuppings and classes at the roastery.'" [events]="cuppings"></us-events-list></div>
        <div data-slot="template-section" data-backdrop="caustics">
          <us-caustics [speed]="0.5"></us-caustics>
          <us-footer-newsletter [brand]="'Ember & Bean'" [tagline]="'Small-batch coffee from Bristol.'" [columns]="footer" [note]="'Roasting since 2014'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter>
        </div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly coffees = coffees
  protected readonly cuppings = cuppings
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly story = story
  protected readonly themeStyle = themeStyle
}
