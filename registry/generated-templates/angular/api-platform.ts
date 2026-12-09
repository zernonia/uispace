import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroSearch } from './components/uiverse/hero-search'
import { FeaturesList } from './components/uiverse/features-list'
import { IntegrationsGrid } from './components/uiverse/integrations-grid'
import { StatusPage } from './components/uiverse/status-page'
import { PricingSlider } from './components/uiverse/pricing-slider'
import { FooterColumns } from './components/uiverse/footer-columns'
import { FlowLines } from './components/uiverse-pro/flow-lines'
import { Constellation } from './components/uiverse-pro/constellation'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, themeStyle } from './content'

// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
@Component({
  selector: 'app-api-platform',
  imports: [NavbarMega, HeroSearch, FeaturesList, IntegrationsGrid, StatusPage, PricingSlider, FooterColumns, FlowLines, Constellation],
  template: `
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
  `,
})
export class ApiPlatformPage {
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
