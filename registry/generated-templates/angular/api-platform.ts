import { Component } from '@angular/core'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroSearch } from './components/uispace/hero-search'
import { FeaturesList } from './components/uispace/features-list'
import { IntegrationsGrid } from './components/uispace/integrations-grid'
import { StatusPage } from './components/uispace/status-page'
import { PricingSlider } from './components/uispace/pricing-slider'
import { FooterColumns } from './components/uispace/footer-columns'
import { FlowLines } from './components/uispace/flow-lines'
import { Constellation } from './components/uispace/constellation'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, themeStyle } from './content'

// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
@Component({
  selector: 'app-api-platform',
  imports: [NavbarMega, HeroSearch, FeaturesList, IntegrationsGrid, StatusPage, PricingSlider, FooterColumns, FlowLines, Constellation],
  template: `
    <main data-template="api-platform" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar-mega [brand]="'relay'" [menus]="menus" [links]="['Pricing', 'Status']" [cta]="'Get API keys'"></us-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="flow-lines">
        <us-flow-lines></us-flow-lines>
        <us-hero-search [heading]="'Every channel, one API'" [subheading]="'Send SMS, WhatsApp, email and push from one endpoint, with fallbacks, retries and webhooks you can trust. Search the docs to start.'" [examples]="examples" [popular]="popular" [button]="'Search docs'"></us-hero-search>
      </div>
      <div data-slot="template-section"><us-features-list [heading]="'Boring in the best way'" [subheading]="'The parts of messaging you should not have to build.'" [eyebrow]="'Why Relay'" [items]="reasons" [button]="'Read the quickstart'"></us-features-list></div>
      <div data-slot="template-section"><us-integrations-grid [title]="'Connects to your stack'" [subtitle]="'Or call us from anywhere with HTTP.'" [items]="integrations"></us-integrations-grid></div>
      <div data-slot="template-section"><us-status-page [brand]="'Relay'" [components]="services" [incidents]="incidents"></us-status-page></div>
      <div data-slot="template-section" data-backdrop="constellation">
        <us-constellation [speed]="0.5"></us-constellation>
        <us-pricing-slider [title]="'Pay per message, on the page'" [subtitle]="'Volume pricing for every channel. No contracts.'" [unit]="'messages a month'" [stops]="volume" [index]="2" [features]="included" [cta]="'Get API keys'"></us-pricing-slider>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'relay'" [tagline]="'Every channel, one API.'" [columns]="footer" [legal]="'© 2026 Relay Communications, Inc.'"></us-footer-columns></div>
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
