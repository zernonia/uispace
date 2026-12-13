import { Component } from '@angular/core'
import { NavbarMega } from './components/uispace/navbar-mega'
import { HeroCentered } from './components/uispace/hero-centered'
import { FeaturesCompare } from './components/uispace/features-compare'
import { StatsCards } from './components/uispace/stats-cards'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { FaqSplit } from './components/uispace/faq-split'
import { CtaDownload } from './components/uispace/cta-download'
import { FooterColumns } from './components/uispace/footer-columns'
import { WarpTunnel } from './components/uispace-pro/warp-tunnel'
import { NeonGrid } from './components/uispace/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from './content'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
@Component({
  selector: 'app-vpn',
  imports: [NavbarMega, HeroCentered, FeaturesCompare, StatsCards, PricingToggle, FaqSplit, CtaDownload, FooterColumns, WarpTunnel, NeonGrid],
  template: `
    <main data-template="vpn" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar-mega [brand]="'Warpline'" [menus]="menus" [links]="['Pricing', 'Servers']" [cta]="'Get Warpline'"></us-navbar-mega></div>
      <div data-slot="template-section" data-backdrop="warp-tunnel">
        <us-warp-tunnel [speed]="0.6"></us-warp-tunnel>
        <us-hero-centered [badge]="'Audited no-logs, December 2026'" [title]="'Private, at the speed of your line'" [subtitle]="'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.'" [primary]="'Get Warpline'" [secondary]="'Read the audit'"></us-hero-centered>
      </div>
      <div data-slot="template-section"><us-features-compare [heading]="'Faster, and checked'" [subheading]="'Warpline against the average big-name VPN.'" [us]="'Warpline'" [them]="'Typical VPN'" [rows]="versus"></us-features-compare></div>
      <div data-slot="template-section"><us-stats-cards [items]="cards" [heading]="'Right now on the network'"></us-stats-cards></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Free, or everything'" [subtitle]="'Thirty-day refund, no questions.'" [plans]="plans"></us-pricing-toggle></div>
      <div data-slot="template-section"><us-faq-split [title]="'Privacy questions'" [subtitle]="'Our transparency report has the rest.'" [items]="faqs"></us-faq-split></div>
      <div data-slot="template-section" data-backdrop="neon-grid">
        <us-neon-grid></us-neon-grid>
        <us-cta-download [heading]="'Every device, one account'" [subheading]="'Ten devices on Plus. Open-source apps on every platform.'" [app]="'Warpline'" [version]="'6.2'" [platforms]="platforms"></us-cta-download>
      </div>
      <div data-slot="template-section"><us-footer-columns [brand]="'Warpline'" [tagline]="'Private, at full speed.'" [columns]="footer" [legal]="'© 2026 Warpline AG, Zürich'"></us-footer-columns></div>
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
