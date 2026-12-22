/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { Navbar } from '@registry/react/navbar'
import { HeroCentered } from '@registry/react/hero-centered'
import { ProductGrid } from '@registry/react/product-grid'
import { FeaturesSteps } from '@registry/react/features-steps'
import { ResourceLibrary } from '@registry/react/resource-library'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { CtaEmail } from '@registry/react/cta-email'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { OrigamiCrane } from '@registry-pro/react/origami-crane'
import { ParticleMorph } from '@registry-pro/react/particle-morph'
import { footer, how, kits, nav, tutorials, voices, theme } from '../template-content/origami-studio'

// Craft shop: Fold, paper and lessons for origami: a crane folding itself behind the hero, the kits, three steps, a tutorial library, customers’ words and a sign-up over paper particles that change shape.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="origami-studio" data-us-scheme="light" style={theme as CSSProperties}>
        <div data-slot="template-section"><Navbar brand={'Fold'} links={nav} value={'shop'} cta={'Shop kits'} /></div>
        <div data-slot="template-section" data-backdrop="origami-crane">
          <OrigamiCrane speed={0.5} />
          <HeroCentered badge={'New: modular stars kit'} title={'One square of paper, a thousand things'} subtitle={'Japanese washi, kits cut to size and slow videos that show every crease. Your first crane takes twelve minutes.'} primary={'Shop kits'} secondary={'Fold a crane now'} />
        </div>
        <div data-slot="template-section"><ProductGrid heading={'Kits and paper'} subheading={'Everything cut, printed and ready.'} items={kits} currency={'GBP'} /></div>
        <div data-slot="template-section"><FeaturesSteps title={'How it works'} subtitle={'Calm, slow, and very satisfying.'} items={how} /></div>
        <div data-slot="template-section"><ResourceLibrary heading={'Learn to fold'} subheading={'Free videos, guides and printable diagrams.'} resources={tutorials} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Folders say'} items={voices} /></div>
        <div data-slot="template-section" data-backdrop="particle-morph">
          <ParticleMorph speed={0.5} />
          <CtaEmail title={'A new model every Sunday'} subtitle={'One diagram, one video, ten quiet minutes.'} placeholder={'you@email.com'} button={'Send me folds'} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Fold'} tagline={'Paper, kits and lessons.'} columns={footer} note={'Folded in Bath'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
      </main>
    </div>
  )
}
