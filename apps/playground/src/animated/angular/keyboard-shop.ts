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
import { NeonGrid } from '@registry-pro/angular/neon-grid'
import { boards, cart, footer, menus, points, reviews, shipping, versus, themeStyle } from '../template-content/keyboard-shop'

// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
@Component({
  selector: 'demo-keyboard-shop',
  imports: [NavbarMega, HeroSplit, ProductGrid, FeaturesCompare, ReviewsSummary, CheckoutSummary, FooterNewsletter, Keycaps, NeonGrid],
  template: `
    <div data-slot="template-page">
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
