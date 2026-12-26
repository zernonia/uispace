/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroApp } from '@registry/react/hero-app'
import { StatsCounters } from '@registry/react/stats-counters'
import { FeaturesScroll } from '@registry/react/features-scroll'
import { DashboardActivity } from '@registry/react/dashboard-activity'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { CtaDownload } from '@registry/react/cta-download'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { Plasma } from '@registry-pro/react/plasma'
import { RippleRings } from '@registry/react/ripple-rings'
import { coach, feed, footer, incoming, numbers, plans, platforms, screens, theme } from '../template-content/fitness-app'

// Fitness app: Pulse, strength training that adapts: red on black, the app hero on a plasma storm, numbers that count up, coaching told as you scroll, a live feed of PRs, plans and a download over spreading rings.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="fitness-app" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'PULSE'} links={[{ id: 'train', label: 'Train' }, { id: 'science', label: 'Science' }, { id: 'pricing', label: 'Pricing' }]} value={'train'} cta={'Start training'} /></div>
        <div data-slot="template-section" data-backdrop="plasma">
          <Plasma speed={0.5} />
          <HeroApp heading={'Get stronger without guessing'} screens={screens} subheading={'Pulse writes your programme, checks your form with the camera and tells you when to push and when to rest.'} rating={'4.9 from 58,000 lifters'} />
        </div>
        <div data-slot="template-section"><StatsCounters items={numbers} heading={'Lifted with Pulse'} subtitle={'Since launch in 2024.'} /></div>
        <div data-slot="template-section"><FeaturesScroll heading={'A coach in your pocket'} items={coach} subheading={'Scroll through a training week.'} /></div>
        <div data-slot="template-section"><DashboardActivity items={feed} heading={'Happening now in Pulse'} incoming={incoming} /></div>
        <div data-slot="template-section"><PricingToggle title={'Train free, or with a coach'} plans={plans} subtitle={'Pulse Coach is free for 14 days.'} /></div>
        <div data-slot="template-section" data-backdrop="ripple-rings">
          <RippleRings />
          <CtaDownload heading={'Your first programme is ready'} platforms={platforms} subheading={'Answer four questions; Pulse does the rest.'} app={'Pulse'} version={'4.0'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Pulse'} columns={footer} tagline={'Get stronger without guessing.'} note={'Built in Stockholm'} /></div>
      </main>
    </div>
  )
}
