import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroSplit } from './components/uiverse/hero-split'
import { ProductGrid } from './components/uiverse/product-grid'
import { FeaturesCompare } from './components/uiverse/features-compare'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { CheckoutSummary } from './components/uiverse/checkout-summary'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { Keycaps } from './components/uiverse-pro/keycaps'
import { NeonGrid } from './components/uiverse-pro/neon-grid'
import { boards, cart, footer, menus, points, reviews, shipping, versus, themeStyle } from './content'

// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
@Component({
  selector: 'app-keyboard-shop',
  imports: [NavbarMega, HeroSplit, ProductGrid, FeaturesCompare, ReviewsSummary, CheckoutSummary, FooterNewsletter, Keycaps, NeonGrid],
  template: `
    <main data-template="keyboard-shop" data-uv-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar-mega [brand]="'keystroke'" [menus]="menus" [links]="['Sound tests', 'Build guide']" [cta]="'Shop boards'"></uv-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="keycaps">
        <uv-keycaps [speed]="0.6"></uv-keycaps>
        <uv-hero-split [title]="'Type on something you love'" [subtitle]="'Gasket-mounted aluminium boards with hot-swap sockets, thick PBT caps and a sound you will want to record.'" [points]="points" [cta]="'Shop the K65'"></uv-hero-split>
      </div>
      <div data-slot="template-section"><uv-product-grid [heading]="'Boards and parts'" [subheading]="'Build it, swap it, make it yours.'" [items]="boards"></uv-product-grid></div>
      <div data-slot="template-section"><uv-features-compare [heading]="'Not your office keyboard'" [subheading]="'What changes when it is made to last.'" [us]="'Keystroke'" [them]="'Typical boards'" [rows]="versus"></uv-features-compare></div>
      <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'Typists say'"></uv-reviews-summary></div>
      <div data-slot="template-section"><uv-checkout-summary [lines]="cart" [deliveries]="shipping" [currency]="'USD'" [tax]="0"></uv-checkout-summary></div>
      <div data-slot="template-section" data-backdrop="neon-grid">
        <uv-neon-grid></uv-neon-grid>
        <uv-footer-newsletter [brand]="'keystroke'" [tagline]="'Keyboards worth the noise.'" [columns]="footer" [note]="'Built in Portland'"></uv-footer-newsletter>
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
