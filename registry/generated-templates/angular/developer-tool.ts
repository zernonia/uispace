import { Component } from '@angular/core'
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
@Component({
  selector: 'app-developer-tool',
  imports: [Navbar, HeroTerminal, FeaturesSteps, FeaturesBento, IntegrationsGrid, PricingSlider, TestimonialsGrid, CtaEmail, FooterColumns],
  template: `
    <main>
      <uv-navbar [brand]="'Acme'" [links]="navLinks" [value]="'product'" [cta]="'Get started'"></uv-navbar>
      <uv-hero-terminal [badge]="'v1.0 is out'" [title]="'Motion-first components for every framework'" [subtitle]="'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.'" [command]="'npx uiverse add pricing-toggle'"></uv-hero-terminal>
      <uv-features-steps [title]="'From install to shipped in three steps'" [subtitle]="'No config files, no build plugins.'" [items]="howSteps"></uv-features-steps>
      <uv-features-bento [title]="'Built for the details'" [subtitle]="'The parts of a UI kit you usually have to write yourself.'" [items]="bentoTiles"></uv-features-bento>
      <uv-integrations-grid [title]="'Works with your stack'" [subtitle]="'Connect the tools your team already uses.'" [items]="integrations"></uv-integrations-grid>
      <uv-pricing-slider [title]="'Pay for what you use'" [subtitle]="'Every feature on every plan. The price follows your traffic.'" [unit]="'monthly active users'" [stops]="priceStops" [index]="2" [features]="sliderFeatures"></uv-pricing-slider>
      <uv-testimonials-grid [title]="'What people say'" [subtitle]="'Reviews from teams using uiverse in production.'" [items]="reviews"></uv-testimonials-grid>
      <uv-cta-email [title]="'Be first to try uiverse Pro'" [subtitle]="'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'"></uv-cta-email>
      <uv-footer-columns [brand]="'Acme'" [tagline]="'Interfaces that move the way people expect.'" [columns]="footerColumns" [legal]="'© 2026 Acme Inc. All rights reserved.'"></uv-footer-columns>
    </main>
  `,
})
export class DeveloperToolPage {
  protected readonly bentoTiles = bentoTiles
  protected readonly footerColumns = footerColumns
  protected readonly howSteps = howSteps
  protected readonly integrations = integrations
  protected readonly navLinks = navLinks
  protected readonly priceStops = priceStops
  protected readonly reviews = reviews
  protected readonly sliderFeatures = sliderFeatures
}
