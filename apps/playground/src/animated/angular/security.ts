// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroTerminal } from '@registry/angular/hero-terminal'
import { LogosMarquee } from '@registry/angular/logos-marquee'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { BentoProduct } from '@registry/angular/bento-product'
import { StatusPage } from '@registry/angular/status-page'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaEmail } from '@registry/angular/cta-email'
import { FooterColumns } from '@registry/angular/footer-columns'
import { CodeRain } from '@registry-pro/angular/code-rain'
import { HexGrid } from '@registry-pro/angular/hex-grid'
import { bento, footer, incidents, nav, plans, services, teams, versus, themeStyle } from '../template-content/security'

// Security platform: Bastion, runtime security: green on black, code raining behind a terminal hero, a comparison, a live product bento, the public status page and plans, signed off over a glowing hex grid.
@Component({
  selector: 'demo-security',
  imports: [Navbar, HeroTerminal, LogosMarquee, FeaturesCompare, BentoProduct, StatusPage, PricingToggle, CtaEmail, FooterColumns, CodeRain, HexGrid],
  template: `
    <div data-slot="template-page">
      <main data-template="security" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar [brand]="'bastion'" [links]="nav" [value]="'platform'" [cta]="'Protect an app'"></us-navbar></div>
        <div data-slot="template-section" data-backdrop="code-rain">
          <us-code-rain [speed]="0.6"></us-code-rain>
          <us-hero-terminal [badge]="'New: leaked-key rotation'" [title]="'Stops the attack, not just the alert'" [subtitle]="'Bastion runs beside your services and blocks injection, SSRF and leaked keys as they happen, with under a millisecond of overhead.'" [command]="'curl -fsSL bastion.sh | sh'" [output]="'Ready. Import the component and press save.'" [primary]="'Read the docs'"></us-hero-terminal>
        </div>
        <div data-slot="template-section"><us-logos-marquee [heading]="'Protecting production at'" [logos]="teams"></us-logos-marquee></div>
        <div data-slot="template-section"><us-features-compare [heading]="'Scanners tell you. Bastion stops it.'" [subheading]="'Runtime protection against the tools you already have.'" [us]="'Bastion'" [them]="'Scanners'" [rows]="versus"></us-features-compare></div>
        <div data-slot="template-section"><us-bento-product [eyebrow]="'Inside the console'" [title]="'Quiet until it matters'" [cards]="bento" [subtitle]="'Everything Bastion did today, on one screen.'"></us-bento-product></div>
        <div data-slot="template-section"><us-status-page [brand]="'Bastion'" [components]="services" [incidents]="incidents"></us-status-page></div>
        <div data-slot="template-section"><us-pricing-toggle [title]="'Priced by services, not requests'" [subtitle]="'Free for your first five. No overage fees.'" [plans]="plans"></us-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="hex-grid">
          <us-hex-grid></us-hex-grid>
          <us-cta-email [title]="'Security notes, monthly'" [subtitle]="'What attackers tried this month, and what stopped them.'" [placeholder]="'you@company.dev'" [button]="'Subscribe'"></us-cta-email>
        </div>
        <div data-slot="template-section"><us-footer-columns [brand]="'bastion'" [tagline]="'Runtime security for cloud apps.'" [columns]="footer" [legal]="'© 2026 Bastion Security, Inc. SOC 2 Type II.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly bento = bento
  protected readonly footer = footer
  protected readonly incidents = incidents
  protected readonly nav = nav
  protected readonly plans = plans
  protected readonly services = services
  protected readonly teams = teams
  protected readonly versus = versus
  protected readonly themeStyle = themeStyle
}
