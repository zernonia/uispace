// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroSearch } from '@registry/angular/hero-search'
import { FeaturesList } from '@registry/angular/features-list'
import { IntegrationsGrid } from '@registry/angular/integrations-grid'
import { StatusPage } from '@registry/angular/status-page'
import { PricingSlider } from '@registry/angular/pricing-slider'
import { FooterColumns } from '@registry/angular/footer-columns'
import { FlowLines } from '@registry-pro/angular/flow-lines'
import { Constellation } from '@registry-pro/angular/constellation'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, themeStyle } from '../template-content/api-platform'

// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
@Component({
  selector: 'demo-api-platform',
  imports: [NavbarMega, HeroSearch, FeaturesList, IntegrationsGrid, StatusPage, PricingSlider, FooterColumns, FlowLines, Constellation],
  template: `
    <div data-slot="template-page">
      <main data-template="api-platform" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'relay'" [menus]="menus" [links]="['Pricing', 'Status']" [cta]="'Get API keys'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="flow-lines">
          <uv-flow-lines></uv-flow-lines>
          <uv-hero-search [heading]="'Every channel, one API'" [subheading]="'Send SMS, WhatsApp, email and push from one endpoint, with fallbacks, retries and webhooks you can trust. Search the docs to start.'" [examples]="examples" [popular]="popular" [button]="'Search docs'"></uv-hero-search>
        </div>
        <div data-slot="template-section"><uv-features-list [heading]="'Boring in the best way'" [subheading]="'The parts of messaging you should not have to build.'" [eyebrow]="'Why Relay'" [items]="reasons" [button]="'Read the quickstart'"></uv-features-list></div>
        <div data-slot="template-section"><uv-integrations-grid [title]="'Connects to your stack'" [subtitle]="'Or call us from anywhere with HTTP.'" [items]="integrations"></uv-integrations-grid></div>
        <div data-slot="template-section"><uv-status-page [brand]="'Relay'" [components]="services" [incidents]="incidents"></uv-status-page></div>
        <div data-slot="template-section" data-backdrop="constellation">
          <uv-constellation [speed]="0.5"></uv-constellation>
          <uv-pricing-slider [title]="'Pay per message, on the page'" [subtitle]="'Volume pricing for every channel. No contracts.'" [unit]="'messages a month'" [stops]="volume" [index]="2" [features]="included"></uv-pricing-slider>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'relay'" [tagline]="'Every channel, one API.'" [columns]="footer" [legal]="'© 2026 Relay Communications, Inc.'"></uv-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly examples = examples
  protected readonly footer = footer
  protected readonly incidents = incidents
  protected readonly included = included
  protected readonly integrations = integrations
  protected readonly menus = menus
  protected readonly popular = popular
  protected readonly reasons = reasons
  protected readonly services = services
  protected readonly volume = volume
  protected readonly themeStyle = themeStyle
}
