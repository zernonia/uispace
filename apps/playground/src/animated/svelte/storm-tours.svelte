<script lang="ts">
  // Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
  // Adventure tours: Stormfront, storm-chasing tours on the Great Plains: a tornado twisting behind the hero, numbers, how a day goes, dates with seats left, guests’ words and honest answers.
  import Navbar from '@registry/svelte/navbar.svelte'
  import HeroCentered from '@registry/svelte/hero-centered.svelte'
  import StatsCounters from '@registry/svelte/stats-counters.svelte'
  import FeaturesSteps from '@registry/svelte/features-steps.svelte'
  import EventsList from '@registry/svelte/events-list.svelte'
  import TestimonialsGrid from '@registry/svelte/testimonials-grid.svelte'
  import FaqSplit from '@registry/svelte/faq-split.svelte'
  import FooterNewsletter from '@registry/svelte/footer-newsletter.svelte'
  import Tornado from '@registry-pro/svelte/tornado.svelte'
  import { faqs, footer, how, nav, numbers, reviews, tours, themeStyle } from '../template-content/storm-tours'
</script>

<div data-slot="template-page">
  <main data-template="storm-tours" data-us="" data-us-scheme="dark" style={themeStyle}>
    <div data-slot="template-section"><Navbar brand={'Stormfront'} links={nav} value={'tours'} cta={'Book a seat'} /></div>
    <div data-slot="template-section" data-backdrop="tornado">
      <Tornado speed={0.6} />
      <HeroCentered title={'Chase the biggest weather on Earth'} badge={'2027 season: May 8 – July 2'} subtitle={'Seven to ten days on the Great Plains with meteorologists who have seen 214 tornadoes, from a safe and very good view.'} primary={'See the tours'} secondary={'How we stay safe'} />
    </div>
    <div data-slot="template-section"><StatsCounters items={numbers} heading={'Sixteen seasons'} subtitle={'Counted carefully, chased carefully.'} /></div>
    <div data-slot="template-section"><FeaturesSteps title={'A day on tour'} items={how} subtitle={'Forecast, drive, watch, repeat.'} /></div>
    <div data-slot="template-section"><EventsList heading={'2027 tours'} events={tours} subheading={'Eight guests per van, two guides.'} /></div>
    <div data-slot="template-section"><TestimonialsGrid title={'From the van'} items={reviews} subtitle={'Guests, in their own words.'} /></div>
    <div data-slot="template-section"><FaqSplit title={'The honest answers'} items={faqs} subtitle={'Or call us: we love talking about weather.'} /></div>
    <div data-slot="template-section"><FooterNewsletter brand={'Stormfront'} columns={footer} tagline={'Storm-chasing tours since 2011.'} note={'Norman, Oklahoma'} /></div>
  </main>
</div>
