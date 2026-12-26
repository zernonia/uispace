/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroAnswer } from '@registry/react/hero-answer'
import { LogosMarquee } from '@registry/react/logos-marquee'
import { FeaturesScroll } from '@registry/react/features-scroll'
import { FeaturesBento } from '@registry/react/features-bento'
import { FeaturesCompare } from '@registry/react/features-compare'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { FaqSearch } from '@registry/react/faq-search'
import { CtaBanner } from '@registry/react/cta-banner'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { Galaxy } from '@registry/react/galaxy'
import { Nebula } from '@registry/react/nebula'
import { bento, faqs, footer, labs, menus, plans, questions, steps, versus, voices, theme } from '../template-content/ai-agent'

// AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a hero that answers a question in front of you, each number opening its source, on a drifting galaxy; then the method step by step, a comparison, plans and a sign-off on a nebula.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="ai-agent" data-us="" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><NavbarMega brand={'Lumen'} menus={menus} links={['Pricing', 'Research']} cta={'Start free'} /></div>
        <div data-slot="template-section" data-backdrop="galaxy">
          <Galaxy speed={0.5} />
          <HeroAnswer heading={'Research that cites its sources'} questions={questions} subheading={'Lumen reads four hundred papers and filings, argues with itself, and links every sentence to the line it came from.'} primary={'Start free'} note={'Five reports a month, no card.'} questionsLabel={'Try a question'} />
        </div>
        <div data-slot="template-section"><LogosMarquee logos={labs} heading={'Used by research teams at'} /></div>
        <div data-slot="template-section"><FeaturesScroll heading={'From question to cited brief'} items={steps} subheading={'Scroll through what happens in the nine minutes after you hit enter.'} /></div>
        <div data-slot="template-section"><FeaturesBento title={'Built for people who check'} items={bento} subtitle={'The numbers our users quote back to us.'} /></div>
        <div data-slot="template-section"><FeaturesCompare heading={'Not another chatbot'} rows={versus} subheading={'What changes when an AI has to show its work.'} us={'Lumen'} them={'Chat assistants'} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'People who click the citations'} items={voices} /></div>
        <div data-slot="template-section"><PricingToggle title={'Start free, research forever'} plans={plans} subtitle={'Five reports a month on us. Upgrade when Lumen becomes part of the job.'} /></div>
        <div data-slot="template-section"><FaqSearch title={'Before you ask Lumen'} items={faqs} subtitle={'Ask us these first.'} /></div>
        <div data-slot="template-section" data-backdrop="nebula">
          <Nebula />
          <CtaBanner title={'Bring the question you’ve been putting off'} subtitle={'Nine minutes from now you’ll have two pages, and every line will hold.'} primary={'Start free'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Lumen'} columns={footer} tagline={'Research that cites its sources.'} note={'Made in Edinburgh'} heading={'The monthly reading list'} text={'Ten papers our users could not stop citing. One email a month.'} placeholder={'you@lab.org'} /></div>
      </main>
    </div>
  )
}
