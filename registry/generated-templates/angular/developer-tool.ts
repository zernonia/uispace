import { Component } from '@angular/core'
import { Navbar } from './components/uiverse/navbar'
import { HeroTerminal } from './components/uiverse/hero-terminal'
import { LogosMarquee } from './components/uiverse/logos-marquee'
import { FeaturesSteps } from './components/uiverse/features-steps'
import { BentoProduct } from './components/uiverse/bento-product'
import { IntegrationsGrid } from './components/uiverse/integrations-grid'
import { PricingSlider } from './components/uiverse/pricing-slider'
import { TestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { CtaEmail } from './components/uiverse/cta-email'
import { FooterColumns } from './components/uiverse/footer-columns'
import { bento, footer, included, integrations, minutes, nav, steps, teams, testimonials, themeStyle } from './content'

// Developer tool: Kiln, preview deployments for every pull request: a dark, lime-accented page with a terminal hero, three steps, a bento of build stats and a live CLI, integrations and usage pricing.
@Component({
  selector: 'app-developer-tool',
  imports: [Navbar, HeroTerminal, LogosMarquee, FeaturesSteps, BentoProduct, IntegrationsGrid, PricingSlider, TestimonialsMarquee, CtaEmail, FooterColumns],
  template: `
    <main data-template="developer-tool" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><uv-navbar [brand]="'kiln'" [links]="nav" [value]="'docs'" [cta]="'Deploy a preview'"></uv-navbar></div>
      <div data-slot="template-section"><uv-hero-terminal [badge]="'v2 · database branching is here'" [title]="'A preview for every pull request, in 400ms'" [subtitle]="'Kiln boots your branch with its own URL, its own database and real seed data, then tears it down when you merge.'" [command]="'npx kiln init'" [primary]="'Read the quickstart'"></uv-hero-terminal></div>
      <div data-slot="template-section"><uv-logos-marquee [heading]="'Shipping previews at'" [logos]="teams"></uv-logos-marquee></div>
      <div data-slot="template-section"><uv-features-steps [title]="'Three commands. Then you forget it exists.'" [subtitle]="'No YAML, no dashboards to babysit.'" [items]="steps"></uv-features-steps></div>
      <div data-slot="template-section"><uv-bento-product [eyebrow]="'Under the hood'" [title]="'Fast because it remembers'" [cards]="bento" [subtitle]="'Every build warms the cache for the next one.'"></uv-bento-product></div>
      <div data-slot="template-section"><uv-integrations-grid [title]="'Plugs into the stack you have'" [subtitle]="'Git hosts, databases, issue trackers and the tools that test it all.'" [items]="integrations"></uv-integrations-grid></div>
      <div data-slot="template-section"><uv-pricing-slider [title]="'Pay for build minutes, nothing else'" [subtitle]="'Previews, seats and database branches are unlimited on every plan.'" [unit]="'build minutes a month'" [stops]="minutes" [index]="2" [features]="included"></uv-pricing-slider></div>
      <div data-slot="template-section"><uv-testimonials-marquee [title]="'Reviewers click links now'" [items]="testimonials"></uv-testimonials-marquee></div>
      <div data-slot="template-section"><uv-cta-email [title]="'Get the changelog, monthly'" [subtitle]="'What shipped, what broke and what we learned. No marketing.'" [placeholder]="'you@company.dev'" [button]="'Subscribe'"></uv-cta-email></div>
      <div data-slot="template-section"><uv-footer-columns [brand]="'kiln'" [tagline]="'Preview deployments for every pull request.'" [columns]="footer" [legal]="'© 2026 Kiln Systems, Inc.'"></uv-footer-columns></div>
    </main>
  `,
})
export class DeveloperToolPage {
  protected readonly bento = bento
  protected readonly footer = footer
  protected readonly included = included
  protected readonly integrations = integrations
  protected readonly minutes = minutes
  protected readonly nav = nav
  protected readonly steps = steps
  protected readonly teams = teams
  protected readonly testimonials = testimonials
  protected readonly themeStyle = themeStyle
}
