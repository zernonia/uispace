import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { ProductGrid } from './components/uispace/product-grid'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { EventsList } from './components/uispace/events-list'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { GodRays } from './components/uispace-pro/god-rays'
import { Caustics } from './components/uispace-pro/caustics'
import { coffees, cuppings, footer, nav, reviews, story, themeStyle } from './content'

// Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
@Component({
  selector: 'app-coffee-roaster',
  imports: [Navbar, HeroCentered, FeaturesAlternating, ProductGrid, ReviewsSummary, EventsList, FooterNewsletter, GodRays, Caustics],
  template: `
    <main data-template="coffee-roaster" data-us="" data-us-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Ember & Bean'" [links]="nav" [value]="'shop'" [cta]="'Subscribe'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="god-rays">
        <us-god-rays [speed]="0.6"></us-god-rays>
        <us-hero-centered [title]="'Roasted on Tuesday, in your cup by Thursday'" [badge]="'New crop: Huila, Colombia'" [subtitle]="'Seven farms we visit every harvest, roasted in small batches on a 1962 Probat in Bristol.'" [primary]="'Shop coffee'" [secondary]="'Start a subscription'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-features-alternating [items]="story" [heading]="'From farm to Thursday'"></us-features-alternating></div>
      <div data-slot="template-section"><us-product-grid [heading]="'The shop'" [items]="coffees" [subheading]="'Whole bean or ground for your brewer.'" [currency]="'GBP'"></us-product-grid></div>
      <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'From our cups to yours'"></us-reviews-summary></div>
      <div data-slot="template-section"><us-events-list [heading]="'Come and taste'" [events]="cuppings" [subheading]="'Cuppings and classes at the roastery.'"></us-events-list></div>
      <div data-slot="template-section" data-backdrop="caustics">
        <us-caustics [speed]="0.5"></us-caustics>
        <us-footer-newsletter [brand]="'Ember & Bean'" [columns]="footer" [tagline]="'Small-batch coffee from Bristol.'" [note]="'Roasting since 2014'"></us-footer-newsletter>
      </div>
    </main>
  `,
})
export class CoffeeRoasterPage {
  protected readonly coffees = coffees
  protected readonly cuppings = cuppings
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly story = story
  protected readonly themeStyle = themeStyle
}
