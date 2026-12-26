/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroSplit } from '@registry/react/hero-split'
import { FeaturesBento } from '@registry/react/features-bento'
import { ProductDetail } from '@registry/react/product-detail'
import { ReviewsSummary } from '@registry/react/reviews-summary'
import { FaqSplit } from '@registry/react/faq-split'
import { CtaEmail } from '@registry/react/cta-email'
import { FooterColumns } from '@registry/react/footer-columns'
import { Ferrofluid } from '@registry-pro/react/ferrofluid'
import { Metaballs } from '@registry-pro/react/metaballs'
import { details, faqs, footer, menus, points, reviews, shades, tiles, theme } from '../template-content/audio-hardware'

// Hardware product: Ferro, a speaker with a magnetic-fluid driver: a dark page whose hero sits beside living ferrofluid, a bento of measured numbers, the product page, reviews, answers and a sign-up over drifting metaballs.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="audio-hardware" data-us="" data-us-scheme="dark" data-template-look="guides" style={theme as CSSProperties}>
        <div data-slot="template-section"><NavbarMega brand={'Ferro'} menus={menus} links={['Reviews', 'Support']} cta={'Buy Ferro One'} /></div>
        <div data-slot="template-section" data-backdrop="ferrofluid">
          <Ferrofluid speed={0.6} />
          <HeroSplit title={'Bass you can see moving'} subtitle={'Ferro One uses a drop of magnetic fluid instead of rubber, so the driver moves further and stops cleaner. It is the deepest sound we have heard from a bookshelf.'} points={points} cta={'Buy Ferro One'} />
        </div>
        <div data-slot="template-section"><FeaturesBento title={'Measured, then published'} items={tiles} subtitle={'The numbers our lab and an independent one agree on.'} /></div>
        <div data-slot="template-section"><ProductDetail name={'Ferro One'} price={890} description={'A powered bookshelf speaker with a ferrofluid-damped driver, room tuning and every input you need.'} colors={shades} sizes={['Single', 'Pair']} details={details} rating={4.9} reviews={642} /></div>
        <div data-slot="template-section"><ReviewsSummary reviews={reviews} heading={'From people who listen closely'} /></div>
        <div data-slot="template-section"><FaqSplit title={'How it works'} items={faqs} subtitle={'Or book an hour in a listening room.'} /></div>
        <div data-slot="template-section" data-backdrop="metaballs">
          <Metaballs />
          <CtaEmail title={'Engineering notes, when we have them'} subtitle={'How the driver works, what we measured and what we got wrong.'} placeholder={'you@email.com'} button={'Subscribe'} />
        </div>
        <div data-slot="template-section"><FooterColumns brand={'Ferro'} columns={footer} tagline={'Speakers with a magnetic heart.'} legal={'© 2026 Ferro Audio GmbH'} /></div>
      </main>
    </div>
  )
}
