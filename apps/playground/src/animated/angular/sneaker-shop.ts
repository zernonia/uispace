// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroSplit } from '@registry/angular/hero-split'
import { ProductGrid } from '@registry/angular/product-grid'
import { ProductDetail } from '@registry/angular/product-detail'
import { ReviewsSummary } from '@registry/angular/reviews-summary'
import { CheckoutSummary } from '@registry/angular/checkout-summary'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { GlassCubes } from '@registry-pro/angular/glass-cubes'
import { bag, details, footer, menus, points, reviews, shades, shipping, shoes, themeStyle } from '../template-content/sneaker-shop'

// Online shop: Stride, running shoes: a bright shop with glass cubes tumbling behind the hero, a mega menu, a filterable grid with quick add, a full product page, reviews and a one-screen checkout.
@Component({
  selector: 'demo-sneaker-shop',
  imports: [NavbarMega, HeroSplit, ProductGrid, ProductDetail, ReviewsSummary, CheckoutSummary, FooterNewsletter, GlassCubes],
  template: `
    <div data-slot="template-page">
      <main data-template="sneaker-shop" data-us-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'Stride'" [menus]="menus" [links]="['Run club', 'Stories']" [cta]="'Find your shoe'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="glass-cubes">
          <us-glass-cubes [speed]="0.6"></us-glass-cubes>
          <us-hero-split [title]="'Run further, feel less of it'" [subtitle]="'The Glide 4 is lighter, softer and made from recycled bottles. Try it for 60 days; send it back if it is not right.'" [points]="points" [cta]="'Shop the Glide 4'"></us-hero-split>
        </div>
        <div data-slot="template-section"><us-product-grid [heading]="'New this season'" [subheading]="'Road, trail, race and recovery.'" [items]="shoes"></us-product-grid></div>
        <div data-slot="template-section"><us-product-detail [name]="'Stride Glide 4'" [price]="140" [description]="'A light daily trainer with a springy foam that lasts 800 km, and an upper knitted from 12 recycled bottles.'" [colors]="shades" [sizes]="['6', '7', '8', '9', '10', '11', '12']" [details]="details" [rating]="4.8" [reviews]="1284"></us-product-detail></div>
        <div data-slot="template-section"><us-reviews-summary [reviews]="reviews" [heading]="'Runner reviews'"></us-reviews-summary></div>
        <div data-slot="template-section"><us-checkout-summary [lines]="bag" [deliveries]="shipping" [currency]="'GBP'" [tax]="0"></us-checkout-summary></div>
        <div data-slot="template-section"><us-footer-newsletter [brand]="'Stride'" [tagline]="'Shoes for the long way round.'" [columns]="footer" [note]="'Made in Manchester'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly bag = bag
  protected readonly details = details
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly points = points
  protected readonly reviews = reviews
  protected readonly shades = shades
  protected readonly shipping = shipping
  protected readonly shoes = shoes
  protected readonly themeStyle = themeStyle
}
