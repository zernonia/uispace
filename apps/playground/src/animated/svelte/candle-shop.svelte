<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import ProductGrid from '@registry/svelte/product-grid.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import Flames from '@registry-pro/svelte/flames.svelte'
  import Lanterns from '@registry/svelte/lanterns.svelte'
  import { candles, footer, nav, reviews, story, themeStyle } from '../template-content/candle-shop'
</script>

<div data-slot="template-page">
  <main data-template="candle-shop" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Hearth'} links={nav} value={'shop'} cta={'Shop candles'} /></div>
    <div data-slot="template-section" data-backdrop="flames">
      <Flames speed={0.7} />
      <HeroCentered badge={'Winter orange is back'} title={'Light something slow'} subtitle={'Hand-poured rapeseed wax, scents made in Grasse and jars we refill for life. Sixty hours of quiet in every one.'} primary={'Shop candles'} secondary={'How refills work'} />
    </div>
    <div data-slot="template-section"><ProductGrid heading={'The candles'} subheading={'Poured in Hereford, one batch a day.'} items={candles} currency={'GBP'} /></div>
    <div data-slot="template-section"><FeaturesAlternating heading={'Made to burn, then to come back'} items={story} /></div>
    <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Lit in living rooms'} /></div>
    <div data-slot="template-section" data-backdrop="lanterns">
      <Lanterns speed={0.5} />
      <FooterNewsletter brand={'Hearth'} tagline={'Candles poured by hand.'} columns={footer} note={'Hereford, England'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
    </div>
  </main>
</div>
