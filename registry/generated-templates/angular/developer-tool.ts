import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroTerminal } from './components/uispace/hero-terminal'
import { LogosMarquee } from './components/uispace/logos-marquee'
import { FeaturesSteps } from './components/uispace/features-steps'
import { BentoProduct } from './components/uispace/bento-product'
import { IntegrationsGrid } from './components/uispace/integrations-grid'
import { PricingSlider } from './components/uispace/pricing-slider'
import { TestimonialsMarquee } from './components/uispace/testimonials-marquee'
import { CtaEmail } from './components/uispace/cta-email'
import { FooterColumns } from './components/uispace/footer-columns'
import { bento, footer, included, integrations, minutes, nav, steps, teams, testimonials, themeStyle } from './content'

// Developer tool: Kiln, preview deployments for every pull request: a dark, lime-accented page with a terminal hero, three steps, a bento of build stats and a live CLI, integrations and usage pricing.
@Component({
  selector: 'app-developer-tool',
  imports: [Navbar, HeroTerminal, LogosMarquee, FeaturesSteps, BentoProduct, IntegrationsGrid, PricingSlider, TestimonialsMarquee, CtaEmail, FooterColumns],
  template: `
    <main data-template="developer-tool" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'kiln'" [links]="nav" [value]="'docs'" [cta]="'Deploy a preview'"></us-navbar></div>
      <div data-slot="template-section"><us-hero-terminal [badge]="'v2 · database branching is here'" [title]="'A preview for every pull request, in 400ms'" [subtitle]="'Kiln boots your branch with its own URL, its own database and real seed data, then tears it down when you merge.'" [command]="'npx kiln init'" [output]="'Ready in 412ms. pr-482.kiln.dev'" [primary]="'Read the quickstart'"></us-hero-terminal></div>
      <div data-slot="template-section"><us-logos-marquee [heading]="'Shipping previews at'" [logos]="teams"></us-logos-marquee></div>
      <div data-slot="template-section"><us-features-steps [title]="'Three commands. Then you forget it exists.'" [subtitle]="'No YAML, no dashboards to babysit.'" [items]="steps"></us-features-steps></div>
      <div data-slot="template-section"><us-bento-product [eyebrow]="'Under the hood'" [title]="'Fast because it remembers'" [cards]="bento" [subtitle]="'Every build warms the cache for the next one.'"></us-bento-product></div>
      <div data-slot="template-section"><us-integrations-grid [title]="'Plugs into the stack you have'" [subtitle]="'Git hosts, databases, issue trackers and the tools that test it all.'" [items]="integrations"></us-integrations-grid></div>
      <div data-slot="template-section"><us-pricing-slider [title]="'Pay for build minutes, nothing else'" [subtitle]="'Previews, seats and database branches are unlimited on every plan.'" [unit]="'build minutes a month'" [stops]="minutes" [index]="2" [features]="included" [cta]="'Deploy a preview'"></us-pricing-slider></div>
      <div data-slot="template-section"><us-testimonials-marquee [title]="'Reviewers click links now'" [items]="testimonials"></us-testimonials-marquee></div>
      <div data-slot="template-section"><us-cta-email [title]="'Get the changelog, monthly'" [subtitle]="'What shipped, what broke and what we learned. No marketing.'" [placeholder]="'you@company.dev'" [button]="'Subscribe'"></us-cta-email></div>
      <div data-slot="template-section"><us-footer-columns [brand]="'kiln'" [tagline]="'Preview deployments for every pull request.'" [columns]="footer" [legal]="'© 2026 Kiln Systems, Inc.'"></us-footer-columns></div>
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
