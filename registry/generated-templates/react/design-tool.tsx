import type { CSSProperties } from 'react'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { LogosMarquee } from './components/uiverse/logos-marquee'
import { FeaturesBento } from './components/uiverse/features-bento'
import { FeaturesScroll } from './components/uiverse/features-scroll'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { CtaDownload } from './components/uiverse/cta-download'
import { FooterNewsletter } from './components/uiverse/footer-newsletter'
import { IridescentKnot } from './components/uiverse-pro/iridescent-knot'
import { GradientMesh } from './components/uiverse-pro/gradient-mesh'
import { footer, menus, plans, platforms, story, studios, tiles, voices, theme } from './content'

// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
export function DesignToolPage() {
  return (
    <main data-template="design-tool" data-uv-scheme="dark" style={theme as CSSProperties}>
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
      <div data-slot="template-section"><FooterNewsletter brand={'Prismatic'} tagline={'Design things that move.'} columns={footer} note={'Made in Copenhagen'} /></div>
    </main>
  )
}
