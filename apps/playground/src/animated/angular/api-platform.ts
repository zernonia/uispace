// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroRequest } from '@registry/angular/hero-request'
import { FeaturesList } from '@registry/angular/features-list'
import { CaseStudy } from '@registry/angular/case-study'
import { StatusPage } from '@registry/angular/status-page'
import { IntegrationsGrid } from '@registry/angular/integrations-grid'
import { PricingSlider } from '@registry/angular/pricing-slider'
import { CtaBanner } from '@registry/angular/cta-banner'
import { FooterColumns } from '@registry/angular/footer-columns'
import { FlowLines } from '@registry/angular/flow-lines'
import { cases, footer, incidents, included, integrations, menus, reasons, results, samples, services, volume, themeStyle } from '../template-content/api-platform'

// API platform: Relay, one API for WhatsApp, SMS, email and push: a hero where you send a request and watch it fall back from one channel to the next, a customer’s numbers, the public status page, prices on the page and one call to action over flowing lines.
@Component({
  selector: 'demo-api-platform',
  imports: [NavbarMega, HeroRequest, FeaturesList, CaseStudy, StatusPage, IntegrationsGrid, PricingSlider, CtaBanner, FooterColumns, FlowLines],
  template: `
    <div data-slot="template-page">
      <main data-template="api-platform" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'relay'" [menus]="menus" [links]="['Pricing', 'Status']" [cta]="'Get API keys'"></us-navbar-mega></div>
        <div data-slot="template-section"><us-hero-request [heading]="'Send it once. It arrives.'" [samples]="samples" [cases]="cases" [subheading]="'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.'" [primary]="'Get API keys'" [secondary]="'Read the docs'" [note]="'1,000 messages free every month. No card.'" [sender]="'Corner Bakery'" [message]="'Your order is ready. Show 4829 at the counter.'"></us-hero-request></div>
        <div data-slot="template-section"><us-features-list [heading]="'The parts you’d rather not build'" [items]="reasons" [subheading]="'Every messaging system ends up needing these. Yours starts with them.'" [button]="'Read the quickstart'"></us-features-list></div>
        <div data-slot="template-section"><us-case-study [company]="'Parcelwise'" [quote]="'We had four vendors and a spreadsheet of which country used which. Moving to Relay took an afternoon, and support stopped hearing about missing codes.'" [author]="'Ines Duarte'" [metrics]="results" [byline]="'Staff engineer, Parcelwise'" [hue]="260" [link]="'How they moved'"></us-case-study></div>
        <div data-slot="template-section"><us-status-page [brand]="'Relay'" [components]="services" [incidents]="incidents"></us-status-page></div>
        <div data-slot="template-section"><us-integrations-grid [title]="'Already in your stack'" [items]="integrations" [subtitle]="'Or call it from anything that speaks HTTP.'"></us-integrations-grid></div>
        <div data-slot="template-section"><us-pricing-slider [title]="'Pay for what arrives'" [unit]="'messages a month'" [stops]="volume" [cta]="'Get API keys'" [subtitle]="'Every price is on this page. No contracts, no sales call.'" [index]="2" [features]="included"></us-pricing-slider></div>
        <div data-slot="template-section" data-backdrop="flow-lines">
          <us-flow-lines></us-flow-lines>
          <us-cta-banner [title]="'Send your first message in five minutes'" [subtitle]="'The first thousand every month are free.'" [primary]="'Get API keys'" [secondary]="'Read the docs'"></us-cta-banner>
        </div>
        <div data-slot="template-section"><us-footer-columns [brand]="'relay'" [columns]="footer" [tagline]="'Send it once. It arrives.'" [legal]="'© 2026 Relay Communications, Inc.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly cases = cases
  protected readonly footer = footer
  protected readonly incidents = incidents
  protected readonly included = included
  protected readonly integrations = integrations
  protected readonly menus = menus
  protected readonly reasons = reasons
  protected readonly results = results
  protected readonly samples = samples
  protected readonly services = services
  protected readonly volume = volume
  protected readonly themeStyle = themeStyle
}
