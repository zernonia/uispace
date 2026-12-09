// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroSplit } from '@registry/angular/hero-split'
import { LogosCycle } from '@registry/angular/logos-cycle'
import { StatsCards } from '@registry/angular/stats-cards'
import { FeaturesBento } from '@registry/angular/features-bento'
import { CaseStudy } from '@registry/angular/case-study'
import { PricingSlider } from '@registry/angular/pricing-slider'
import { FaqSplit } from '@registry/angular/faq-split'
import { CtaEmail } from '@registry/angular/cta-email'
import { FooterColumns } from '@registry/angular/footer-columns'
import { Silk } from '@registry-pro/angular/silk'
import { FlowLines } from '@registry-pro/angular/flow-lines'
import { cards, clients, faqs, footer, included, nav, points, results, tiles, volume, themeStyle } from '../template-content/fintech'

// Fintech platform: Ledgerline, payouts for marketplaces: a teal page with a split hero on drifting silk, live volume cards, a bento, a customer story that counts its results, usage pricing and a sign-up over flowing lines.
@Component({
  selector: 'demo-fintech',
  imports: [Navbar, HeroSplit, LogosCycle, StatsCards, FeaturesBento, CaseStudy, PricingSlider, FaqSplit, CtaEmail, FooterColumns, Silk, FlowLines],
  template: `
    <div data-slot="template-page">
      <main data-template="fintech" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Ledgerline'" [links]="nav" [value]="'product'" [cta]="'Get API keys'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="silk">
          <uv-silk [speed]="0.5"></uv-silk>
          <uv-hero-split [title]="'Pay every seller, in every currency, on time'" [subtitle]="'Ledgerline is the payout and ledger layer for marketplaces. Two API calls, and your sellers are paid the same day.'" [points]="points" [cta]="'Start in sandbox'"></uv-hero-split>
        </div>
        <div data-slot="template-section"><uv-logos-cycle [heading]="'Moving money for'" [logos]="clients"></uv-logos-cycle></div>
        <div data-slot="template-section"><uv-stats-cards [items]="cards" [heading]="'This month on Ledgerline'"></uv-stats-cards></div>
        <div data-slot="template-section"><uv-features-bento [title]="'Everything between checkout and payout'" [subtitle]="'Onboarding, ledger, payouts and the reports finance asks for.'" [items]="tiles"></uv-features-bento></div>
        <div data-slot="template-section"><uv-case-study [company]="'Stallholder'" [quote]="'We moved forty thousand sellers to Ledgerline in a week. Payout tickets dropped by two thirds, and finance closes the month in a day.'" [author]="'Nadia Rahman'" [byline]="'CFO, Stallholder'" [metrics]="results" [hue]="175"></uv-case-study></div>
        <div data-slot="template-section"><uv-pricing-slider [title]="'One price, by volume'" [subtitle]="'No per-payout fees on local rails. No minimums.'" [unit]="'dollars a month'" [stops]="volume" [index]="2" [features]="included"></uv-pricing-slider></div>
        <div data-slot="template-section"><uv-faq-split [title]="'The questions finance asks'" [subtitle]="'Or email compliance@ledgerline.com.'" [items]="faqs"></uv-faq-split></div>
        <div data-slot="template-section" data-backdrop="flow-lines">
          <uv-flow-lines></uv-flow-lines>
          <uv-cta-email [title]="'Get sandbox keys today'" [subtitle]="'Production access usually takes four days.'" [placeholder]="'you@marketplace.com'" [button]="'Get keys'"></uv-cta-email>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Ledgerline'" [tagline]="'Payouts and ledgers for marketplaces.'" [columns]="footer" [legal]="'© 2026 Ledgerline Ltd. Authorised by the FCA (FRN 912034).'"></uv-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly cards = cards
  protected readonly clients = clients
  protected readonly faqs = faqs
  protected readonly footer = footer
  protected readonly included = included
  protected readonly nav = nav
  protected readonly points = points
  protected readonly results = results
  protected readonly tiles = tiles
  protected readonly volume = volume
  protected readonly themeStyle = themeStyle
}
