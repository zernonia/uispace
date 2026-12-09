// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Navbar } from '@registry/angular/navbar'
import { HeroApp } from '@registry/angular/hero-app'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { FeaturesCompare } from '@registry/angular/features-compare'
import { PricingToggle } from '@registry/angular/pricing-toggle'
import { CtaDownload } from '@registry/angular/cta-download'
import { FooterNewsletter } from '@registry/angular/footer-newsletter'
import { PlasmaBall } from '@registry-pro/angular/plasma-ball'
import { LiquidChrome } from '@registry-pro/angular/liquid-chrome'
import { footer, numbers, plans, platforms, screens, story, versus, themeStyle } from '../template-content/ev-charging'

// EV charging: Volta, fast charging along the motorways: an app hero on a crackling plasma ball, numbers, the trip told as you scroll, a comparison, plans and a download over liquid chrome.
@Component({
  selector: 'demo-ev-charging',
  imports: [Navbar, HeroApp, StatsCounters, FeaturesScroll, FeaturesCompare, PricingToggle, CtaDownload, FooterNewsletter, PlasmaBall, LiquidChrome],
  template: `
    <div data-slot="template-page">
      <main data-template="ev-charging" data-uv-scheme="dark" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar [brand]="'Volta'" [links]="[{ id: 'charge', label: 'Charge' }, { id: 'hubs', label: 'Hubs' }, { id: 'fleet', label: 'Fleet' }]" [value]="'charge'" [cta]="'Get the app'"></uv-navbar></div>
        <div data-slot="template-section" data-backdrop="plasma-ball">
          <uv-plasma-ball [speed]="0.6"></uv-plasma-ball>
          <uv-hero-app [heading]="'Eighty percent before your coffee'" [subheading]="'350 kW chargers every forty miles on the motorway, with roofs, toilets and plug-and-charge. They work, 99.4% of the time.'" [screens]="screens" [rating]="'4.8 from 22,000 drivers'"></uv-hero-app>
        </div>
        <div data-slot="template-section"><uv-stats-counters [heading]="'The network today'" [subtitle]="'Live from 412 hubs.'" [items]="numbers"></uv-stats-counters></div>
        <div data-slot="template-section"><uv-features-scroll [heading]="'Plan, plug, go'" [subheading]="'Scroll through a trip to Edinburgh.'" [items]="story"></uv-features-scroll></div>
        <div data-slot="template-section"><uv-features-compare [heading]="'Charging that just works'" [subheading]="'Volta against the average public network.'" [us]="'Volta'" [them]="'Others'" [rows]="versus"></uv-features-compare></div>
        <div data-slot="template-section"><uv-pricing-toggle [title]="'Pay as you go, or save'" [subtitle]="'Membership pays for itself in two charges.'" [plans]="plans"></uv-pricing-toggle></div>
        <div data-slot="template-section" data-backdrop="liquid-chrome">
          <uv-liquid-chrome [speed]="0.5"></uv-liquid-chrome>
          <uv-cta-download [heading]="'Your car, recognised at the bay'" [subheading]="'Set up plug and charge once; never tap a screen again.'" [app]="'Volta'" [version]="'4.6'" [platforms]="platforms"></uv-cta-download>
        </div>
        <div data-slot="template-section"><uv-footer-newsletter [brand]="'Volta'" [tagline]="'Fast charging that works.'" [columns]="footer" [note]="'Powered by wind and sun'"></uv-footer-newsletter></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly footer = footer
  protected readonly numbers = numbers
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly screens = screens
  protected readonly story = story
  protected readonly versus = versus
  protected readonly themeStyle = themeStyle
}
