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
      <main data-template="sneaker-shop" data-uv-scheme="light" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'Stride'" [menus]="menus" [links]="['Run club', 'Stories']" [cta]="'Find your shoe'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="glass-cubes">
          <uv-glass-cubes [speed]="0.6"></uv-glass-cubes>
          <uv-hero-split [title]="'Run further, feel less of it'" [subtitle]="'The Glide 4 is lighter, softer and made from recycled bottles. Try it for 60 days; send it back if it is not right.'" [points]="points" [cta]="'Shop the Glide 4'"></uv-hero-split>
        </div>
        <div data-slot="template-section"><uv-product-grid [heading]="'New this season'" [subheading]="'Road, trail, race and recovery.'" [items]="shoes"></uv-product-grid></div>
        <div data-slot="template-section"><uv-product-detail [name]="'Stride Glide 4'" [price]="140" [description]="'A light daily trainer with a springy foam that lasts 800 km, and an upper knitted from 12 recycled bottles.'" [colors]="shades" [sizes]="['6', '7', '8', '9', '10', '11', '12']" [details]="details" [rating]="4.8" [reviews]="1284"></uv-product-detail></div>
        <div data-slot="template-section"><uv-reviews-summary [reviews]="reviews" [heading]="'Runner reviews'"></uv-reviews-summary></div>
        <div data-slot="template-section"><uv-checkout-summary [lines]="bag" [deliveries]="shipping" [currency]="'GBP'" [tax]="0"></uv-checkout-summary></div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Stride'" [tagline]="'Shoes for the long way round.'" [columns]="footer" [note]="'Made in Manchester'"></uv-footer-newsletter></div>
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
