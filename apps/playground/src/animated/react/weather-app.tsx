/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroApp } from '@registry/react/hero-app'
import { FeaturesScroll } from '@registry/react/features-scroll'
import { ReviewsSummary } from '@registry/react/reviews-summary'
import { PricingSingle } from '@registry/react/pricing-single'
import { CtaDownload } from '@registry/react/cta-download'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { RainGlass } from '@registry-pro/react/rain-glass'
import { BirdFlock } from '@registry-pro/react/bird-flock'
import { footer, platforms, reviews, screens, story, theme } from '../template-content/weather-app'

// Weather app: Nimbus, weather that tells you what to wear: a rain-on-glass hero with the app sliding through screens, the features told as you scroll, reviews, one plan and a download with birds wheeling behind it.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="weather-app" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Nimbus'} links={[{ id: 'app', label: 'App' }, { id: 'plus', label: 'Nimbus+' }, { id: 'data', label: 'Our data' }]} value={'app'} cta={'Get Nimbus'} /></div>
        <div data-slot="template-section" data-backdrop="rain-glass">
          <RainGlass />
          <HeroApp heading={'Know when to take the umbrella'} subheading={'Rain to the minute, and what to wear in plain words. Nimbus blends radar from four agencies, so it is right more often than the sky.'} screens={screens} rating={'4.8 from 96,000 ratings'} />
        </div>
        <div data-slot="template-section"><FeaturesScroll heading={'Weather, translated'} subheading={'Scroll for the three things Nimbus does differently.'} items={story} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'Dry, happy people'} /></div>
        <div data-slot="template-section"><PricingSingle plan={'Nimbus+'} text={'Minute-by-minute rain, plans that move with the weather and no ads. Share with your family.'} monthly={3} yearly={2} features={['Minute rain alerts', 'Plan around rain', 'No ads', 'Family sharing', 'Widgets']} minSeats={1} /></div>
        <div data-slot="template-section" data-backdrop="bird-flock">
          <BirdFlock />
          <CtaDownload heading={'Free, with no ads for a month'} subheading={'Then free forever, or Nimbus+ for the good stuff.'} app={'Nimbus'} version={'7.1'} platforms={platforms} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Nimbus'} tagline={'Weather, translated.'} columns={footer} note={'Made in Edinburgh, where it rains'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
      </main>
    </div>
  )
}
