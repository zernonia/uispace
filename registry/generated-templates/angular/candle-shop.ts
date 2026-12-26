import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { ProductGrid } from './components/uispace/product-grid'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Flames } from './components/uispace-pro/flames'
import { Lanterns } from './components/uispace/lanterns'
import { candles, footer, nav, reviews, story, themeStyle } from './content'

// Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
@Component({
  selector: 'app-candle-shop',
  imports: [Navbar, HeroCentered, ProductGrid, FeaturesAlternating, ReviewsSummary, FooterNewsletter, Flames, Lanterns],
  template: `
    <main data-template="candle-shop" data-us="" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Hearth'" [links]="nav" [value]="'shop'" [cta]="'Shop candles'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="flames">
        <us-flames [speed]="0.7"></us-flames>
        <us-hero-centered [title]="'Light something slow'" [badge]="'Winter orange is back'" [subtitle]="'Hand-poured rapeseed wax, scents made in Grasse and jars we refill for life. Sixty hours of quiet in every one.'" [primary]="'Shop candles'" [secondary]="'How refills work'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-product-grid [heading]="'The candles'" [items]="candles" [subheading]="'Poured in Hereford, one batch a day.'" [currency]="'GBP'"></us-product-grid></div>
      <div data-slot="template-section"><us-features-alternating [items]="story" [heading]="'Made to burn, then to come back'"></us-features-alternating></div>
      <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'Lit in living rooms'"></us-reviews-summary></div>
      <div data-slot="template-section" data-backdrop="lanterns">
        <us-lanterns [speed]="0.5"></us-lanterns>
        <us-footer-newsletter [brand]="'Hearth'" [columns]="footer" [tagline]="'Candles poured by hand.'" [note]="'Hereford, England'"></us-footer-newsletter>
      </div>
    </main>
  `,
})
export class CandleShopPage {
  protected readonly candles = candles
  protected readonly footer = footer
  protected readonly nav = nav
  protected readonly reviews = reviews
  protected readonly story = story
  protected readonly themeStyle = themeStyle
}
