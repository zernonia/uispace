import { Component } from '@angular/core'
import { NavbarMega } from './components/uiverse/navbar-mega'
import { HeroCentered } from './components/uiverse/hero-centered'
import { FeaturesCompare } from './components/uiverse/features-compare'
import { StatsCards } from './components/uiverse/stats-cards'
import { PricingToggle } from './components/uiverse/pricing-toggle'
import { FaqSplit } from './components/uiverse/faq-split'
import { CtaDownload } from './components/uiverse/cta-download'
import { FooterColumns } from './components/uiverse/footer-columns'
import { WarpTunnel } from './components/uiverse-pro/warp-tunnel'
import { NeonGrid } from './components/uiverse-pro/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from './content'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
@Component({
  selector: 'app-vpn',
  imports: [NavbarMega, HeroCentered, FeaturesCompare, StatsCards, PricingToggle, FaqSplit, CtaDownload, FooterColumns, WarpTunnel, NeonGrid],
  template: `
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
  `,
})
export class VpnPage {
  protected readonly cards = cards
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly menus = menus
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly versus = versus
  protected readonly themeStyle = themeStyle
}
