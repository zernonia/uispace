import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroCentered } from './components/uispace/hero-centered'
import { ProductGrid } from './components/uispace/product-grid'
import { FeaturesAlternating } from './components/uispace/features-alternating'
import { ReviewsSummary } from './components/uispace/reviews-summary'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Flames } from './components/uispace-pro/flames'
import { Lanterns } from './components/uispace/lanterns'
import { candles, footer, nav, reviews, story, theme } from './content'

// Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
export function CandleShopPage() {
  return (
    <main data-template="candle-shop" data-us-scheme="dark" style={theme as CSSProperties}>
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
  )
}
