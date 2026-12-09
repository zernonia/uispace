// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroCentered } from '@registry/angular/hero-centered'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { StatsCards } from '@registry/angular/stats-cards'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { FaqSplit } from '@registry/angular/faq-split'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterColumns } from '@registry/angular/footer-columns'
import { WarpTunnel } from '@registry-pro/angular/warp-tunnel'
import { NeonGrid } from '@registry-pro/angular/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from '../template-content/vpn'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
@Component({
  selector: 'demo-vpn',
  imports: [NavbarMega, HeroCentered, FeaturesCompare, StatsCards, PricingToggle, FaqSplit, CtaDownload, FooterColumns, WarpTunnel, NeonGrid],
  template: `
    <div data-slot="template-page">
      <main data-template="vpn" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'Warpline'" [menus]="menus" [links]="['Pricing', 'Servers']" [cta]="'Get Warpline'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="warp-tunnel">
          <uv-warp-tunnel [speed]="0.6"></uv-warp-tunnel>
          <uv-hero-centered [badge]="'Audited no-logs, December 2026'" [title]="'Private, at the speed of your line'" [subtitle]="'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.'" [primary]="'Get Warpline'" [secondary]="'Read the audit'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-features-compare [heading]="'Faster, and checked'" [subheading]="'Warpline against the average big-name VPN.'" [us]="'Warpline'" [them]="'Typical VPN'" [rows]="versus"></uv-features-compare></div>
        <div data-slot="template-section"><uv-stats-cards [items]="cards" [heading]="'Right now on the network'"></uv-stats-cards></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Free, or everything'" [subtitle]="'Thirty-day refund, no questions.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section"><uv-faq-split [title]="'Privacy questions'" [subtitle]="'Our transparency report has the rest.'" [items]="faqs"></uv-faq-split></div>
        <div data-slot="template-section" data-backdrop="neon-grid">
          <uv-neon-grid></uv-neon-grid>
          <uv-cta-download [heading]="'Every device, one account'" [subheading]="'Ten devices on Plus. Open-source apps on every platform.'" [app]="'Warpline'" [version]="'6.2'" [platforms]="platforms"></uv-cta-download>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Warpline'" [tagline]="'Private, at full speed.'" [columns]="footer" [legal]="'© 2026 Warpline AG, Zürich'"></uv-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly cards = cards
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly versus = versus
  protected readonly themeStyle = themeStyle
}
