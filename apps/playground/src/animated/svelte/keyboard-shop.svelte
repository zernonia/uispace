<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
  import NavbarMega from '@registry/svelte/navbar-mega.svelte'
  import HeroSplit from '@registry/svelte/hero-split.svelte'
  import ProductGrid from '@registry/svelte/product-grid.svelte'
  import FeaturesCompare from '@registry/svelte/features-compare.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import CheckoutSummary from '@registry/svelte/checkout-summary.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import Keycaps from '@registry-pro/svelte/keycaps.svelte'
  import NeonGrid from '@registry/svelte/neon-grid.svelte'
  import { boards, cart, footer, menus, points, reviews, shipping, versus, themeStyle } from '../template-content/keyboard-shop'
</script>

<div data-slot="template-page">
  <main data-template="keyboard-shop" data-us-scheme="dark" style={themeStyle}>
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
