// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { NavbarMega } from '@registry/solid/navbar-mega'
import { HeroSplit } from '@registry/solid/hero-split'
import { ProductGrid } from '@registry/solid/product-grid'
import { ProductDetail } from '@registry/solid/product-detail'
import { ReviewsSummary } from '@registry/solid/reviews-summary'
import { CheckoutSummary } from '@registry/solid/checkout-summary'
import { FooterNewsletter } from '@registry/solid/footer-newsletter'
import { GlassCubes } from '@registry-pro/solid/glass-cubes'
import { bag, details, footer, menus, points, reviews, shades, shipping, shoes, theme } from '../template-content/sneaker-shop'

// Online shop: Stride, running shoes: a bright shop with glass cubes tumbling behind the hero, a mega menu, a filterable grid with quick add, a full product page, reviews and a one-screen checkout.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="sneaker-shop" data-us-scheme="light" style={theme}>
        <div data-slot="template-section"><NavbarMega brand={'Stride'} menus={menus} links={['Run club', 'Stories']} cta={'Find your shoe'} /></div>
        <div data-slot="template-section" data-backdrop="glass-cubes">
          <GlassCubes speed={0.6} />
          <HeroSplit title={'Run further, feel less of it'} subtitle={'The Glide 4 is lighter, softer and made from recycled bottles. Try it for 60 days; send it back if it is not right.'} points={points} cta={'Shop the Glide 4'} />
        </div>
        <div data-slot="template-section"><ProductGrid heading={'New this season'} subheading={'Road, trail, race and recovery.'} items={shoes} /></div>
        <div data-slot="template-section"><ProductDetail name={'Stride Glide 4'} price={140} description={'A light daily trainer with a springy foam that lasts 800 km, and an upper knitted from 12 recycled bottles.'} colors={shades} sizes={['6', '7', '8', '9', '10', '11', '12']} details={details} rating={4.8} reviews={1284} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Runner reviews'} /></div>
        <div data-slot="template-section"><CheckoutSummary lines={bag} deliveries={shipping} currency={'GBP'} tax={0} /></div>
        <div data-slot="template-section"><FooterNewsletter brand={'Stride'} tagline={'Shoes for the long way round.'} columns={footer} note={'Made in Manchester'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
      </main>
    </div>
  )
}
