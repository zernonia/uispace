/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroBooking } from '@registry/react/hero-booking'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { TestimonialsGrid } from '@registry/react/testimonials-grid'
import { TeamGrid } from '@registry/react/team-grid'
import { EventsList } from '@registry/react/events-list'
import { FaqSplit } from '@registry/react/faq-split'
import { CtaBanner } from '@registry/react/cta-banner'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { WaveLines } from '@registry/react/wave-lines'
import { camps, coaches, faqs, footer, hero, levels, morning, mornings, nav, reviews, theme } from '../template-content/surf-school'

// Surf school: Swell, a surf school in Portugal: a full-width photo you can book from, with the level, the morning and its waves, then the first lesson hour by hour in photos, reviews, coaches, camps, honest answers and a sign-off over drawn waves.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="surf-school" data-us="" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Swell'} links={nav} value={'lessons'} cta={'Book a lesson'} /></div>
        <div data-slot="template-section"><HeroBooking heading={'Stand up on your first morning'} image={hero} choices={levels} days={mornings} subheading={'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'} alt={'Three surfers riding the same small green wave'} ink={'dark'} note={'4.9 from 1,280 first-timers'} choicesLabel={'Who’s surfing?'} daysLabel={'Which morning in January?'} currency={'EUR'} done={'{what}, {when}. We’re holding your board.'} /></div>
        <div data-slot="template-section"><FeaturesAlternating items={morning} heading={'Your first morning'} /></div>
        <div data-slot="template-section"><TestimonialsGrid title={'Wet, happy people'} items={reviews} subtitle={'1,280 of them rated their first lesson. The average is 4.9.'} /></div>
        <div data-slot="template-section"><TeamGrid title={'Who’ll be in the water with you'} members={coaches} subtitle={'The same four faces, all season.'} /></div>
        <div data-slot="template-section"><EventsList heading={'Stay a bit longer'} events={camps} subheading={'Camps for when one morning wasn’t enough.'} button={'Save my place'} joined={'Place saved'} /></div>
        <div data-slot="template-section"><FaqSplit title={'What everyone asks'} items={faqs} subtitle={'Or call Rita on +351 261 555 018. She likes talking about waves.'} /></div>
        <div data-slot="template-section" data-backdrop="wave-lines">
          <WaveLines />
          <CtaBanner title={'Saturday looks good. Three places left.'} subtitle={'Didn’t stand up? Your next lesson is free.'} primary={'Book a lesson'} secondary={'Ask a coach'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Swell'} columns={footer} tagline={'Surf lessons in Ericeira.'} note={'Ericeira, Portugal'} heading={'The Friday forecast'} text={'Which mornings are good for beginners this week, from a coach who checked.'} placeholder={'you@example.com'} /></div>
      </main>
    </div>
  )
}
