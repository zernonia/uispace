/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroGame } from '@registry/react/hero-game'
import { FeaturesSteps } from '@registry/react/features-steps'
import { OnboardingWelcome } from '@registry/react/onboarding-welcome'
import { ResourceLibrary } from '@registry/react/resource-library'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { CtaBanner } from '@registry/react/cta-banner'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { Bubbles } from '@registry/react/bubbles'
import { VoxelWave } from '@registry/react/voxel-wave'
import { ages, cheers, footer, how, library, loves, nav, parents, plans, rounds, theme } from '../template-content/kids-learning'

// Kids learning app: Pebble, maths games for curious kids: a bright, rounded page whose hero is the first game, make ten, with bubbles rising behind it; then three steps, a welcome flow for parents, a library, parents’ voices, plans and a banner over bouncing voxels.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="kids-learning" data-us="" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Pebble'} links={nav} value={'games'} cta={'Play free'} /></div>
        <div data-slot="template-section" data-backdrop="bubbles">
          <Bubbles />
          <HeroGame heading={'Maths that feels like playing'} rounds={rounds} subheading={'Ten-minute games for ages 4 to 11 that adjust to your child. Try this one.'} primary={'Play free'} note={'No ads. No streaks. No shouting.'} cheers={cheers} />
        </div>
        <div data-slot="template-section"><FeaturesSteps title={'How Pebble works'} items={how} subtitle={'Ten minutes a day is plenty.'} /></div>
        <div data-slot="template-section"><OnboardingWelcome roles={ages} interests={loves} product={'Pebble'} question={'How old is your child?'} hint={'We start with games that fit, and adjust as they play.'} interestsQuestion={'What do they love?'} /></div>
        <div data-slot="template-section"><ResourceLibrary heading={'For grown-ups'} resources={library} subheading={'Guides, songs and printables to play away from the screen.'} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Parents say'} items={parents} /></div>
        <div data-slot="template-section"><PricingToggle title={'Free to play'} plans={plans} subtitle={'Five games free forever. Family unlocks the rest.'} /></div>
        <div data-slot="template-section" data-backdrop="voxel-wave">
          <VoxelWave speed={0.7} />
          <CtaBanner title={'Their first game is ready'} subtitle={'No sign-up needed to try.'} primary={'Play free'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Pebble'} columns={footer} tagline={'Maths that feels like playing.'} note={'Made in Dublin'} heading={'A new game every month'} text={'Plus one idea to play at the kitchen table. For grown-ups, once a month.'} placeholder={'you@example.com'} /></div>
      </main>
    </div>
  )
}
