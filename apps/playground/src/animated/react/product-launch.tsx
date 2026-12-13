/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { BannerAnnouncement } from '@registry/react/banner-announcement'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { CtaCountdown } from '@registry/react/cta-countdown'
import { FeaturesShowcase } from '@registry/react/features-showcase'
import { FeaturesAlternating } from '@registry/react/features-alternating'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { FaqSearch } from '@registry/react/faq-search'
import { FooterColumns } from '@registry/react/footer-columns'
import { details, faqs, footer, nav, screens, testimonials, theme } from '../template-content/product-launch'

// Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, with a countdown, screens of the new app sliding in, the details in alternating rows, voices from the beta and searchable FAQs.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="product-launch" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><BannerAnnouncement tag={'Beta'} text={'12,000 people have tried Halo 2.0 early. Join the last beta cohort this week.'} link={'Join the beta'} /></div>
        <div data-slot="template-section"><Navbar brand={'Halo'} links={nav} value={'whats-new'} cta={'Get notified'} /></div>
        <div data-slot="template-section"><HeroCentered badge={'Halo 2.0 · rebuilt from scratch'} title={'A calendar that protects your time'} subtitle={'Halo 2.0 moves meetings around your focus, finds times across time zones and hands you a three-line brief every morning.'} primary={'Get notified at launch'} secondary={'Watch the film'} /></div>
        <div data-slot="template-section"><CtaCountdown title={'Halo 2.0 is almost here'} subtitle={'Free for everyone on Halo 1. We’ll email you the minute it’s live, and never again unless you ask.'} until={Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4} /></div>
        <div data-slot="template-section"><FeaturesShowcase eyebrow={'What’s new'} title={'Three things your calendar never did'} subtitle={'Pick one, or let it play.'} items={screens} interval={5000} /></div>
        <div data-slot="template-section"><FeaturesAlternating heading={'And it gets out of the way'} items={details} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'From the beta'} items={testimonials} /></div>
        <div data-slot="template-section"><FaqSearch title={'Questions about 2.0'} subtitle={'Search, or ask us on launch day.'} items={faqs} /></div>
        <div data-slot="template-section"><FooterColumns brand={'Halo'} tagline={'The calendar that protects your time.'} columns={footer} legal={'© 2026 Halo Calendar Co.'} /></div>
      </main>
    </div>
  )
}
