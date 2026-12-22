/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { ProductGrid } from '@registry/react/product-grid'
import { ReviewsSummary } from '@registry/react/reviews-summary'
import { EventsList } from '@registry/react/events-list'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { GodRays } from '@registry-pro/react/god-rays'
import { Caustics } from '@registry-pro/react/caustics'
import { coffees, cuppings, footer, nav, reviews, story, theme } from '../template-content/coffee-roaster'

// Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="coffee-roaster" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Ember & Bean'} links={nav} value={'shop'} cta={'Subscribe'} /></div>
        <div data-slot="template-section" data-backdrop="god-rays">
          <GodRays speed={0.6} />
          <HeroCentered badge={'New crop: Huila, Colombia'} title={'Roasted on Tuesday, in your cup by Thursday'} subtitle={'Seven farms we visit every harvest, roasted in small batches on a 1962 Probat in Bristol.'} primary={'Shop coffee'} secondary={'Start a subscription'} />
        </div>
        <div data-slot="template-section"><FeaturesAlternating heading={'From farm to Thursday'} items={story} /></div>
        <div data-slot="template-section"><ProductGrid heading={'The shop'} subheading={'Whole bean or ground for your brewer.'} items={coffees} currency={'GBP'} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From our cups to yours'} /></div>
        <div data-slot="template-section"><EventsList heading={'Come and taste'} subheading={'Cuppings and classes at the roastery.'} events={cuppings} /></div>
        <div data-slot="template-section" data-backdrop="caustics">
          <Caustics speed={0.5} />
          <FooterNewsletter brand={'Ember & Bean'} tagline={'Small-batch coffee from Bristol.'} columns={footer} note={'Roasting since 2014'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} />
        </div>
      </main>
    </div>
  )
}
