// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Navbar } from '@registry/solid/navbar'
import { HeroCentered } from '@registry/solid/hero-centered'
import { ProductGrid } from '@registry/solid/product-grid'
import { FeaturesAlternating } from '@registry/solid/features-alternating'
import { ReviewsSummary } from '@registry/solid/reviews-summary'
import { FooterNewsletter } from '@registry/solid/footer-newsletter'
import { Flames } from '@registry-pro/solid/flames'
import { Lanterns } from '@registry/solid/lanterns'
import { candles, footer, nav, reviews, story, theme } from '../template-content/candle-shop'

// Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="candle-shop" data-us="" data-us-scheme="dark" style={theme}>
        <div data-slot="template-section"><Navbar brand={'Hearth'} links={nav} value={'shop'} cta={'Shop candles'} /></div>
        <div data-slot="template-section" data-backdrop="flames">
          <Flames speed={0.7} />
          <HeroCentered title={'Light something slow'} badge={'Winter orange is back'} subtitle={'Hand-poured rapeseed wax, scents made in Grasse and jars we refill for life. Sixty hours of quiet in every one.'} primary={'Shop candles'} secondary={'How refills work'} />
        </div>
        <div data-slot="template-section"><ProductGrid heading={'The candles'} items={candles} subheading={'Poured in Hereford, one batch a day.'} currency={'GBP'} /></div>
        <div data-slot="template-section"><FeaturesAlternating items={story} heading={'Made to burn, then to come back'} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Lit in living rooms'} /></div>
        <div data-slot="template-section" data-backdrop="lanterns">
          <Lanterns speed={0.5} />
          <FooterNewsletter brand={'Hearth'} columns={footer} tagline={'Candles poured by hand.'} note={'Hereford, England'} />
        </div>
      </main>
    </div>
  )
}
