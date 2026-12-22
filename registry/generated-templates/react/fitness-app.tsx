import type { CSSProperties } from 'react'
import { Navbar } from './components/uispace/navbar'
import { HeroApp } from './components/uispace/hero-app'
import { StatsCounters } from './components/uispace/stats-counters'
import { FeaturesScroll } from './components/uispace/features-scroll'
import { DashboardActivity } from './components/uispace/dashboard-activity'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { CtaDownload } from './components/uispace/cta-download'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { Plasma } from './components/uispace-pro/plasma'
import { RippleRings } from './components/uispace/ripple-rings'
import { coach, feed, footer, incoming, numbers, plans, platforms, screens, theme } from './content'

// Fitness app: Pulse, strength training that adapts: red on black, the app hero on a plasma storm, numbers that count up, coaching told as you scroll, a live feed of PRs, plans and a download over spreading rings.
export function FitnessAppPage() {
  return (
    <main data-template="fitness-app" data-us-scheme="dark" style={theme as CSSProperties}>
      <div data-slot="template-section"><Navbar brand={'PULSE'} links={[{ id: 'train', label: 'Train' }, { id: 'science', label: 'Science' }, { id: 'pricing', label: 'Pricing' }]} value={'train'} cta={'Start training'} /></div>
      <div data-slot="template-section" data-backdrop="plasma">
        <Plasma speed={0.5} />
        <HeroApp heading={'Get stronger without guessing'} subheading={'Pulse writes your programme, checks your form with the camera and tells you when to push and when to rest.'} screens={screens} rating={'4.9 from 58,000 lifters'} />
      </div>
      <div data-slot="template-section"><StatsCounters heading={'Lifted with Pulse'} subtitle={'Since launch in 2024.'} items={numbers} /></div>
      <div data-slot="template-section"><FeaturesScroll heading={'A coach in your pocket'} subheading={'Scroll through a training week.'} items={coach} /></div>
      <div data-slot="template-section"><DashboardActivity items={feed} incoming={incoming} heading={'Happening now in Pulse'} /></div>
      <div data-slot="template-section"><PricingToggle title={'Train free, or with a coach'} subtitle={'Pulse Coach is free for 14 days.'} plans={plans} /></div>
      <div data-slot="template-section" data-backdrop="ripple-rings">
        <RippleRings />
        <CtaDownload heading={'Your first programme is ready'} subheading={'Answer four questions; Pulse does the rest.'} app={'Pulse'} version={'4.0'} platforms={platforms} />
      </div>
      <div data-slot="template-section"><FooterNewsletter brand={'Pulse'} tagline={'Get stronger without guessing.'} columns={footer} note={'Built in Stockholm'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
    </main>
  )
}
