/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroRotating } from '@registry/react/hero-rotating'
import { FeaturesTabs } from '@registry/react/features-tabs'
import { ResourceLibrary } from '@registry/react/resource-library'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { FaqSearch } from '@registry/react/faq-search'
import { CtaBanner } from '@registry/react/cta-banner'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { JuliaFractal } from '@registry-pro/react/julia-fractal'
import { Truchet } from '@registry-pro/react/truchet'
import { courses, faqs, footer, library, nav, plans, voices, words, theme } from '../template-content/coding-school'

// Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="coding-school" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'fractal.school'} links={nav} value={'courses'} cta={'Enrol'} /></div>
        <div data-slot="template-section" data-backdrop="julia-fractal">
          <JuliaFractal speed={0.5} />
          <HeroRotating title={'Learn to make'} words={words} subtitle={'Online courses in creative coding, taught by artists who ship. Start with a gradient; finish with a world.'} secondary={'Free library'} primary={'See the courses'} />
        </div>
        <div data-slot="template-section"><FeaturesTabs title={'Courses'} subtitle={'Pick one or take them all.'} items={courses} /></div>
        <div data-slot="template-section"><ResourceLibrary heading={'Free library'} subheading={'Guides, videos and starter repos.'} resources={library} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Students'} items={voices} /></div>
        <div data-slot="template-section"><PricingToggle title={'Start free'} subtitle={'Pay when you want the courses.'} plans={plans} /></div>
        <div data-slot="template-section"><FaqSearch title={'Questions'} subtitle={'Search, or ask in Discord.'} items={faqs} /></div>
        <div data-slot="template-section" data-backdrop="truchet">
          <Truchet speed={0.5} />
          <CtaBanner title={'Your first shader is ten minutes away'} subtitle={'Open the editor; no sign-up needed.'} primary={'Start lesson one'} secondary={'See the gallery'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'fractal.school'} tagline={'Creative coding, taught well.'} columns={footer} note={'Taught from Berlin'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
      </main>
    </div>
  )
}
