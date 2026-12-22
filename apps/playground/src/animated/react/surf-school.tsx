/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { FeaturesSteps } from '@registry/react/features-steps'
import { EventsList } from '@registry/react/events-list'
import { TeamGrid } from '@registry/react/team-grid'
import { TestimonialsGrid } from '@registry/react/testimonials-grid'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { CtaBanner } from '@registry/react/cta-banner'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { WaveLines } from '@registry/react/wave-lines'
import { SandDunes } from '@registry/react/sand-dunes'
import { coaches, footer, how, lessons, nav, plans, reviews, theme } from '../template-content/surf-school'

// Surf school: Swell, a surf school in Portugal: a bright sea-blue page with drawn wave lines behind the hero, three steps to standing up, lessons with places left, coaches, reviews, prices and a sign-off over moving dunes.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="surf-school" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Swell'} links={nav} value={'lessons'} cta={'Book a lesson'} /></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <WaveLines />
          <HeroCentered badge={'Winter swell, warm wetsuits'} title={'Stand up on your first morning'} subtitle={'Small groups, patient coaches and the friendliest beach break in Ericeira. Most people catch a wave in their first two hours.'} primary={'Book a lesson'} secondary={'See the forecast'} />
        </div>
        <div data-slot="template-section"><FeaturesSteps title={'From sand to green wave'} subtitle={'Three steps, usually three days.'} items={how} /></div>
        <div data-slot="template-section"><EventsList heading={'Lessons and camps'} subheading={'Six people per coach, never more.'} events={lessons} /></div>
        <div data-slot="template-section"><TeamGrid title={'Your coaches'} subtitle={'Locals, lifeguards and very good at pushing.'} members={coaches} /></div>
        <div data-slot="template-section"><TestimonialsGrid title={'Wet, happy people'} subtitle={'From first-timers to members.'} items={reviews} /></div>
        <div data-slot="template-section"><PricingToggle title={'Prices'} subtitle={'Board, wetsuit and photos included.'} plans={plans} yearly={false} /></div>
        <div data-slot="template-section" data-backdrop="sand-dunes">
          <SandDunes speed={0.6} />
          <CtaBanner title={'The waves are good this week'} subtitle={'Book by Thursday and we hold a board in your size.'} primary={'Book a lesson'} secondary={'Ask a coach'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Swell'} tagline={'Surf lessons in Ericeira.'} columns={footer} note={'Ericeira, Portugal'} heading={'The Friday forecast'} text={'Which mornings are good for beginners this week, from a coach who checked.'} placeholder={'you@example.com'} /></div>
      </main>
    </div>
  )
}
