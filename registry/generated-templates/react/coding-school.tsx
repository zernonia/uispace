import type { CSSProperties } from 'react'
import { Navbar } from './components/uiverse/navbar'
import { HeroRotating } from './components/uiverse/hero-rotating'
import { FeaturesTabs } from './components/uiverse/features-tabs'
import { ResourceLibrary } from './components/uiverse/resource-library'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { FaqSearch } from './components/uiverse/faq-search'
import { CtaBanner } from './components/uiverse/cta-banner'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { JuliaFractal } from './components/uiverse-pro/julia-fractal'
import { Truchet } from './components/uiverse-pro/truchet'
import { courses, faqs, footer, library, nav, plans, voices, words, theme } from './content'

// Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
export function CodingSchoolPage() {
  return (
    <main data-template="coding-school" data-uv-scheme="dark" style={theme as CSSProperties}>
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
      <div data-slot="template-section"><FooterNewsletter brand={'fractal.school'} tagline={'Creative coding, taught well.'} columns={footer} note={'Taught from Berlin'} /></div>
    </main>
  )
}
