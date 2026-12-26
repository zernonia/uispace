<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import FeaturesAlternating from '@registry/svelte/features-alternating.svelte'
  import ProductGrid from '@registry/svelte/product-grid.svelte'
  import ReviewsSummary from '@registry/svelte/reviews-summary.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import GodRays from '@registry-pro/svelte/god-rays.svelte'
  import Caustics from '@registry-pro/svelte/caustics.svelte'
  import { coffees, cuppings, footer, nav, reviews, story, themeStyle } from '../template-content/coffee-roaster'
</script>

<div data-slot="template-page">
  <main data-template="coffee-roaster" data-us="" data-us-scheme="light" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Ember & Bean'} links={nav} value={'shop'} cta={'Subscribe'} /></div>
    <div data-slot="template-section" data-backdrop="god-rays">
      <GodRays speed={0.6} />
      <HeroCentered title={'Roasted on Tuesday, in your cup by Thursday'} badge={'New crop: Huila, Colombia'} subtitle={'Seven farms we visit every harvest, roasted in small batches on a 1962 Probat in Bristol.'} primary={'Shop coffee'} secondary={'Start a subscription'} />
    </div>
    <div data-slot="template-section"><FeaturesAlternating items={story} heading={'From farm to Thursday'} /></div>
    <div data-slot="template-section"><ProductGrid heading={'The shop'} items={coffees} subheading={'Whole bean or ground for your brewer.'} currency={'GBP'} /></div>
    <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From our cups to yours'} /></div>
    <div data-slot="template-section"><EventsList heading={'Come and taste'} events={cuppings} subheading={'Cuppings and classes at the roastery.'} /></div>
    <div data-slot="template-section" data-backdrop="caustics">
      <Caustics speed={0.5} />
      <FooterNewsletter brand={'Ember & Bean'} columns={footer} tagline={'Small-batch coffee from Bristol.'} note={'Roasting since 2014'} />
    </div>
  </main>
</div>
