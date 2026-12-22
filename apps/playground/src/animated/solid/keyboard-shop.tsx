// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { NavbarMega } from '@registry/solid/navbar-mega'
import { HeroSplit } from '@registry/solid/hero-split'
import { ProductGrid } from '@registry/solid/product-grid'
import { FeaturesCompare } from '@registry/solid/features-compare'
import { ReviewsSummary } from '@registry/solid/reviews-summary'
import { CheckoutSummary } from '@registry/solid/checkout-summary'
import { FooterNewsletter } from '@registry/solid/footer-newsletter'
import { Keycaps } from '@registry-pro/solid/keycaps'
import { NeonGrid } from '@registry/solid/neon-grid'
import { boards, cart, footer, menus, points, reviews, shipping, versus, theme } from '../template-content/keyboard-shop'

// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="keyboard-shop" data-us-scheme="dark" style={theme}>
        <div data-slot="template-section"><NavbarMega brand={'keystroke'} menus={menus} links={['Sound tests', 'Build guide']} cta={'Shop boards'} /></div>
        <div data-slot="template-section" data-backdrop="keycaps">
          <Keycaps speed={0.6} />
          <HeroSplit title={'Type on something you love'} subtitle={'Gasket-mounted aluminium boards with hot-swap sockets, thick PBT caps and a sound you will want to record.'} points={points} cta={'Shop the K65'} />
        </div>
        <div data-slot="template-section"><ProductGrid heading={'Boards and parts'} subheading={'Build it, swap it, make it yours.'} items={boards} /></div>
        <div data-slot="template-section"><FeaturesCompare heading={'Not your office keyboard'} subheading={'What changes when it is made to last.'} us={'Keystroke'} them={'Typical boards'} rows={versus} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Typists say'} /></div>
        <div data-slot="template-section"><CheckoutSummary lines={cart} deliveries={shipping} currency={'USD'} tax={0} /></div>
        <div data-slot="template-section" data-backdrop="neon-grid">
          <NeonGrid />
          <FooterNewsletter brand={'keystroke'} tagline={'Keyboards worth the noise.'} columns={footer} note={'Built in Portland'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
        </div>
      </main>
    </div>
  )
}
