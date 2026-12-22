// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroSplit } from '@registry/angular/hero-split'
import { ProductGrid } from '@registry/angular/product-grid'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { CheckoutSummary } from '@registry/angular/checkout-summary'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { Keycaps } from '@registry-pro/angular/keycaps'
import { NeonGrid } from '@registry/angular/neon-grid'
import { boards, cart, footer, menus, points, reviews, shipping, versus, themeStyle } from '../template-content/keyboard-shop'

// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
@Component({
  selector: 'demo-keyboard-shop',
  imports: [NavbarMega, HeroSplit, ProductGrid, FeaturesCompare, ReviewsSummary, CheckoutSummary, FooterNewsletter, Keycaps, NeonGrid],
  template: `
    <div data-slot="template-page">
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
    </div>
  `,
})
export class Example {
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
