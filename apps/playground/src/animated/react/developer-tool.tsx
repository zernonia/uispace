/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroTerminal } from '@registry/react/hero-terminal'
import { LogosMarquee } from '@registry/react/logos-marquee'
import { FeaturesSteps } from '@registry/react/features-steps'
import { BentoProduct } from '@registry/react/bento-product'
import { IntegrationsGrid } from '@registry/react/integrations-grid'
import { PricingSlider } from '@registry/react/pricing-slider'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { CtaEmail } from '@registry/react/cta-email'
import { FooterColumns } from '@registry/react/footer-columns'
import { bento, footer, included, integrations, minutes, nav, steps, teams, testimonials, theme } from '../template-content/developer-tool'

// Developer tool: Kiln, preview deployments for every pull request: a dark, lime-accented page with a terminal hero, three steps, a bento of build stats and a live CLI, integrations and usage pricing.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="developer-tool" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'kiln'} links={nav} value={'docs'} cta={'Deploy a preview'} /></div>
        <div data-slot="template-section"><HeroTerminal badge={'v2 · database branching is here'} title={'A preview for every pull request, in 400ms'} subtitle={'Kiln boots your branch with its own URL, its own database and real seed data, then tears it down when you merge.'} command={'npx kiln init'} output={'Ready in 412ms. pr-482.kiln.dev'} primary={'Read the quickstart'} /></div>
        <div data-slot="template-section"><LogosMarquee heading={'Shipping previews at'} logos={teams} /></div>
        <div data-slot="template-section"><FeaturesSteps title={'Three commands. Then you forget it exists.'} subtitle={'No YAML, no dashboards to babysit.'} items={steps} /></div>
        <div data-slot="template-section"><BentoProduct eyebrow={'Under the hood'} title={'Fast because it remembers'} cards={bento} subtitle={'Every build warms the cache for the next one.'} /></div>
        <div data-slot="template-section"><IntegrationsGrid title={'Plugs into the stack you have'} subtitle={'Git hosts, databases, issue trackers and the tools that test it all.'} items={integrations} /></div>
        <div data-slot="template-section"><PricingSlider title={'Pay for build minutes, nothing else'} subtitle={'Previews, seats and database branches are unlimited on every plan.'} unit={'build minutes a month'} stops={minutes} index={2} features={included} cta={'Deploy a preview'} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Reviewers click links now'} items={testimonials} /></div>
        <div data-slot="template-section"><CtaEmail title={'Get the changelog, monthly'} subtitle={'What shipped, what broke and what we learned. No marketing.'} placeholder={'you@company.dev'} button={'Subscribe'} /></div>
        <div data-slot="template-section"><FooterColumns brand={'kiln'} tagline={'Preview deployments for every pull request.'} columns={footer} legal={'© 2026 Kiln Systems, Inc.'} /></div>
      </main>
    </div>
  )
}
