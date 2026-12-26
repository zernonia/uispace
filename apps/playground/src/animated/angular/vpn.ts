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
import { NeonGrid } from '@registry/angular/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from '../template-content/vpn'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
@Component({
  selector: 'demo-vpn',
  imports: [NavbarMega, HeroCentered, FeaturesCompare, StatsCards, PricingToggle, FaqSplit, CtaDownload, FooterColumns, WarpTunnel, NeonGrid],
  template: `
    <div data-slot="template-page">
      <main data-template="vpn" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'Warpline'" [menus]="menus" [links]="['Pricing', 'Servers']" [cta]="'Get Warpline'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="warp-tunnel">
          <us-warp-tunnel [speed]="0.6"></us-warp-tunnel>
          <us-hero-centered [title]="'Private, at the speed of your line'" [badge]="'Audited no-logs, December 2026'" [subtitle]="'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.'" [primary]="'Get Warpline'" [secondary]="'Read the audit'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-features-compare [heading]="'Faster, and checked'" [rows]="versus" [subheading]="'Warpline against the average big-name VPN.'" [us]="'Warpline'" [them]="'Typical VPN'"></us-features-compare></div>
        <div data-slot="template-section"><us-stats-cards [items]="cards" [heading]="'Right now on the network'"></us-stats-cards></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Free, or everything'" [plans]="plans" [subtitle]="'Thirty-day refund, no questions.'"></us-pricing-toggle></div>
        <div data-slot="template-section"><us-faq-split [title]="'Privacy questions'" [items]="faqs" [subtitle]="'Our transparency report has the rest.'"></us-faq-split></div>
        <div data-slot="template-section" data-backdrop="neon-grid">
          <us-neon-grid></us-neon-grid>
          <us-cta-download [heading]="'Every device, one account'" [platforms]="platforms" [subheading]="'Ten devices on Plus. Open-source apps on every platform.'" [app]="'Warpline'" [version]="'6.2'"></us-cta-download>
        </div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Warpline'" [columns]="footer" [tagline]="'Private, at full speed.'" [legal]="'© 2026 Warpline AG, Zürich'"></us-footer-columns></div>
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
