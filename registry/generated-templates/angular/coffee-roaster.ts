import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { ProductGrid } from './components/uiverse/product-grid'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { EventsList } from './components/uiverse/events-list'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { GodRays } from './components/uiverse-pro/god-rays'
import { Caustics } from './components/uiverse-pro/caustics'
import { coffees, cuppings, footer, nav, reviews, story, themeStyle } from './content'

// Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
@Component({
  selector: 'app-coffee-roaster',
  imports: [Navbar, HeroCentered, FeaturesAlternating, ProductGrid, ReviewsSummary, EventsList, FooterNewsletter, GodRays, Caustics],
  template: `
    <main data-template="coffee-roaster" data-uv-scheme="light" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'Ember & Bean'" [links]="nav" [value]="'shop'" [cta]="'Subscribe'"></uv-navbar></div>
      <div data-slot="template-section" data-backdrop="god-rays">
        <uv-god-rays [speed]="0.6"></uv-god-rays>
        <uv-hero-centered [badge]="'New crop: Huila, Colombia'" [title]="'Roasted on Tuesday, in your cup by Thursday'" [subtitle]="'Seven farms we visit every harvest, roasted in small batches on a 1962 Probat in Bristol.'" [primary]="'Shop coffee'" [secondary]="'Start a subscription'"></uv-hero-centered>
      </div>
      <div data-slot="template-section"><uv-features-alternating [heading]="'From farm to Thursday'" [items]="story"></uv-features-alternating></div>
      <div data-slot="template-section"><uv-product-grid [heading]="'The shop'" [subheading]="'Whole bean or ground for your brewer.'" [items]="coffees" [currency]="'GBP'"></uv-product-grid></div>
      <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'From our cups to yours'"></uv-reviews-summary></div>
      <div data-slot="template-section"><uv-events-list [heading]="'Come and taste'" [subheading]="'Cuppings and classes at the roastery.'" [events]="cuppings"></uv-events-list></div>
      <div data-slot="template-section" data-backdrop="caustics">
        <uv-caustics [speed]="0.5"></uv-caustics>
        <uv-footer-newsletter [brand]="'Ember & Bean'" [tagline]="'Small-batch coffee from Bristol.'" [columns]="footer" [note]="'Roasting since 2014'"></uv-footer-newsletter>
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
