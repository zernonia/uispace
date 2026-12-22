/** @jsxImportSource react */
// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import type { CSSProperties } from 'react'
import { NavbarMega } from '@registry/react/navbar-mega'
import { HeroCentered } from '@registry/react/hero-centered'
import { LogosMarquee } from '@registry/react/logos-marquee'
import { FeaturesBento } from '@registry/react/features-bento'
import { FeaturesScroll } from '@registry/react/features-scroll'
import { TestimonialsMarquee } from '@registry/react/testimonials-marquee'
import { PricingToggle } from '@registry/react/pricing-toggle'
import { CtaDownload } from '@registry/react/cta-download'
import { FooterNewsletter } from '@registry/react/footer-newsletter'
import { IridescentKnot } from '@registry-pro/react/iridescent-knot'
import { GradientMesh } from '@registry/react/gradient-mesh'
import { footer, menus, plans, platforms, story, studios, tiles, voices, theme } from '../template-content/design-tool'

// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
export function Example() {
  return (
    <div data-slot="template-page">
      <main data-template="design-tool" data-us-scheme="dark" style={theme as CSSProperties}>
        <div data-slot="template-section"><NavbarMega brand={'Prismatic'} menus={menus} links={['Pricing', 'Enterprise']} cta={'Start designing'} /></div>
        <div data-slot="template-section" data-backdrop="iridescent-knot">
          <IridescentKnot speed={0.5} />
          <HeroCentered badge={'New: glass and iridescent materials'} title={'Design things that move'} subtitle={'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.'} primary={'Start designing'} secondary={'Watch the film'} />
        </div>
        <div data-slot="template-section"><LogosMarquee heading={'Studios designing in Prismatic'} logos={studios} /></div>
        <div data-slot="template-section"><FeaturesBento title={'Motion is design'} subtitle={'Everything you need to make it, and nothing to fight.'} items={tiles} /></div>
        <div data-slot="template-section"><FeaturesScroll heading={'Idea to shipped'} subheading={'Scroll through a file.'} items={story} /></div>
        <div data-slot="template-section"><TestimonialsMarquee title={'Designers say'} items={voices} /></div>
        <div data-slot="template-section"><PricingToggle title={'Free to start'} subtitle={'Viewers are always free.'} plans={plans} /></div>
        <div data-slot="template-section" data-backdrop="gradient-mesh">
          <GradientMesh speed={0.5} />
          <CtaDownload heading={'Prismatic for desktop'} subheading={'Offline files, local fonts and the GPU you paid for.'} app={'Prismatic'} version={'3.4'} platforms={platforms} />
        </div>
        <div data-slot="template-section"><FooterNewsletter brand={'Prismatic'} tagline={'Design things that move.'} columns={footer} note={'Made in Copenhagen'} heading={'Get the monthly drop'} text={'New components, blocks and the stories behind them. One email a month.'} /></div>
      </main>
    </div>
  )
}
