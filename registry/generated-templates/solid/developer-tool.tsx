import { Navbar } from './components/uiverse/navbar'
import { HeroTerminal } from './components/uiverse/hero-terminal'
import { FeaturesSteps } from './components/uiverse/features-steps'
import { FeaturesBento } from './components/uiverse/features-bento'
import { IntegrationsGrid } from './components/uiverse/integrations-grid'
import { PricingSlider } from './components/uiverse/pricing-slider'
import { TestimonialsGrid } from './components/uiverse/testimonials-grid'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterColumns } from './components/uiverse/footer-columns'
import { bentoTiles, footerColumns, howSteps, integrations, navLinks, priceStops, reviews, sliderFeatures } from './content'

// Developer tool: For a CLI, SDK or API: a terminal hero, how it works in three steps, a bento of features, integrations, usage pricing, a wall of reviews and an email CTA.
export function DeveloperToolPage() {
  return (
    <main>
      <Navbar brand={'Acme'} links={navLinks} value={'product'} cta={'Get started'} />
      <HeroTerminal badge={'v1.0 is out'} title={'Motion-first components for every framework'} subtitle={'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'} command={'npx uiverse add pricing-toggle'} />
      <FeaturesSteps title={'From install to shipped in three steps'} subtitle={'No config files, no build plugins.'} items={howSteps} />
      <FeaturesBento title={'Built for the details'} subtitle={'The parts of a UI kit you usually have to write yourself.'} items={bentoTiles} />
      <IntegrationsGrid title={'Works with your stack'} subtitle={'Connect the tools your team already uses.'} items={integrations} />
      <PricingSlider title={'Pay for what you use'} subtitle={'Every feature on every plan. The price follows your traffic.'} unit={'monthly active users'} stops={priceStops} index={2} features={sliderFeatures} />
      <TestimonialsGrid title={'What people say'} subtitle={'Reviews from teams using uiverse in production.'} items={reviews} />
      <CtaEmail title={'Be first to try uiverse Pro'} subtitle={'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'} />
      <FooterColumns brand={'Acme'} tagline={'Interfaces that move the way people expect.'} columns={footerColumns} legal={'© 2026 Acme Inc. All rights reserved.'} />
    </main>
  )
}
