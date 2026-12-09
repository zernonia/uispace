import type { CSSProperties } from 'react'
import { Navbar } from './components/uiverse/navbar'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesAlternating } from './components/uiverse/features-alternating'
import { ProductGrid } from './components/uiverse/product-grid'
import { ReviewsSummary } from './components/uiverse/reviews-summary'
import { EventsList } from './components/uiverse/events-list'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { GodRays } from './components/uiverse-pro/god-rays'
import { Caustics } from './components/uiverse-pro/caustics'
import { coffees, cuppings, footer, nav, reviews, story, theme } from './content'

// Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
export function CoffeeRoasterPage() {
  return (
    <main data-template="coffee-roaster" data-uv-scheme="light" style={theme as CSSProperties}>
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
        <FooterNewsletter brand={'Ember & Bean'} tagline={'Small-batch coffee from Bristol.'} columns={footer} note={'Roasting since 2014'} />
      </div>
    </main>
  )
}
