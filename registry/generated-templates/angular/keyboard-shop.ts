import { Component } from '@angular/core'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroSplit } from './components/uispace/hero-split'
import { ProductGrid } from './components/uispace/product-grid'
import { FeaturesCompare } from './components/uispace/features-compare'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { CheckoutSummary } from './components/uispace/checkout-summary'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Keycaps } from './components/uispace-pro/keycaps'
import { NeonGrid } from './components/uispace/neon-grid'
import { boards, cart, footer, menus, points, reviews, shipping, versus, themeStyle } from './content'

// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
@Component({
  selector: 'app-keyboard-shop',
  imports: [NavbarMega, HeroSplit, ProductGrid, FeaturesCompare, ReviewsSummary, CheckoutSummary, FooterNewsletter, Keycaps, NeonGrid],
  template: `
    <main data-template="keyboard-shop" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar-mega [brand]="'keystroke'" [menus]="menus" [links]="['Sound tests', 'Build guide']" [cta]="'Shop boards'"></us-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="keycaps">
        <us-keycaps [speed]="0.6"></us-keycaps>
        <us-hero-split [title]="'Type on something you love'" [subtitle]="'Gasket-mounted aluminium boards with hot-swap sockets, thick PBT caps and a sound you will want to record.'" [points]="points" [cta]="'Shop the K65'"></us-hero-split>
      </div>
      <div data-slot="template-section"><us-product-grid [heading]="'Boards and parts'" [subheading]="'Build it, swap it, make it yours.'" [items]="boards"></us-product-grid></div>
      <div data-slot="template-section"><us-features-compare [heading]="'Not your office keyboard'" [subheading]="'What changes when it is made to last.'" [us]="'Keystroke'" [them]="'Typical boards'" [rows]="versus"></us-features-compare></div>
      <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'Typists say'"></us-reviews-summary></div>
      <div data-slot="template-section"><us-checkout-summary [lines]="cart" [deliveries]="shipping" [currency]="'USD'" [tax]="0"></us-checkout-summary></div>
      <div data-slot="template-section" data-backdrop="neon-grid">
        <us-neon-grid></us-neon-grid>
        <us-footer-newsletter [brand]="'keystroke'" [tagline]="'Keyboards worth the noise.'" [columns]="footer" [note]="'Built in Portland'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter>
      </div>
    </main>
  `,
})
export class KeyboardShopPage {
  protected readonly boards = boards
  protected readonly cart = cart
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly points = points
  protected readonly reviews = reviews
  protected readonly shipping = shipping
  protected readonly versus = versus
  protected readonly themeStyle = themeStyle
}
