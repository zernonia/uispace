/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { StatsCounters } from '@registry/react/stats-counters'
import { FeaturesSteps } from '@registry/react/features-steps'
import { EventsList } from '@registry/react/events-list'
import { TestimonialsGrid } from '@registry/react/testimonials-grid'
import { FaqSplit } from '@registry/react/faq-split'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { Tornado } from '@registry-pro/react/tornado'
import { faqs, footer, how, nav, numbers, reviews, tours, theme } from '../template-content/storm-tours'

// Adventure tours: Stormfront, storm-chasing tours on the Great Plains: a tornado twisting behind the hero, numbers, how a day goes, dates with seats left, guests’ words and honest answers.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="storm-tours" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Stormfront'} links={nav} value={'tours'} cta={'Book a seat'} /></div>
        <div data-slot="template-section" data-backdrop="tornado">
          <Tornado speed={0.6} />
          <HeroCentered badge={'2027 season: May 8 – July 2'} title={'Chase the biggest weather on Earth'} subtitle={'Seven to ten days on the Great Plains with meteorologists who have seen 214 tornadoes, from a safe and very good view.'} primary={'See the tours'} secondary={'How we stay safe'} />
        </div>
        <div data-slot="template-section"><StatsCounters heading={'Sixteen seasons'} subtitle={'Counted carefully, chased carefully.'} items={numbers} /></div>
        <div data-slot="template-section"><FeaturesSteps title={'A day on tour'} subtitle={'Forecast, drive, watch, repeat.'} items={how} /></div>
        <div data-slot="template-section"><EventsList heading={'2027 tours'} subheading={'Eight guests per van, two guides.'} events={tours} /></div>
        <div data-slot="template-section"><TestimonialsGrid title={'From the van'} subtitle={'Guests, in their own words.'} items={reviews} /></div>
        <div data-slot="template-section"><FaqSplit title={'The honest answers'} subtitle={'Or call us: we love talking about weather.'} items={faqs} /></div>
        <div data-slot="template-section"><FooterNewsletter brand={'Stormfront'} tagline={'Storm-chasing tours since 2011.'} columns={footer} note={'Norman, Oklahoma'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
      </main>
    </div>
  )
}
