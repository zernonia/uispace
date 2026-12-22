import { Component } from '@angular/core'
import { Navbar } from './components/uispace/navbar'
import { HeroApp } from './components/uispace/hero-app'
import { StatsCounters } from './components/uispace/stats-counters'
import { FeaturesScroll } from './components/uispace/features-scroll'
import { FeaturesCompare } from './components/uispace/features-compare'
import { PricingToggle } from './components/uispace/pricing-toggle'
import { CtaDownload } from './components/uispace/cta-download'
import { FooterNewsletter } from './components/uispace/footer-newsletter'
import { PlasmaBall } from './components/uispace-pro/plasma-ball'
import { LiquidChrome } from './components/uispace-pro/liquid-chrome'
import { footer, numbers, plans, platforms, screens, story, versus, themeStyle } from './content'

// EV charging: Volta, fast charging along the motorways: an app hero on a crackling plasma ball, numbers, the trip told as you scroll, a comparison, plans and a download over liquid chrome.
@Component({
  selector: 'app-ev-charging',
  imports: [Navbar, HeroApp, StatsCounters, FeaturesScroll, FeaturesCompare, PricingToggle, CtaDownload, FooterNewsletter, PlasmaBall, LiquidChrome],
  template: `
    <main data-template="ev-charging" data-us-scheme="dark" [attr.style]="themeStyle">
      <div data-slot="template-section"><us-navbar [brand]="'Volta'" [links]="[{ id: 'charge', label: 'Charge' }, { id: 'hubs', label: 'Hubs' }, { id: 'fleet', label: 'Fleet' }]" [value]="'charge'" [cta]="'Get the app'"></us-navbar></div>
      <div data-slot="template-section" data-backdrop="plasma-ball">
        <us-plasma-ball [speed]="0.6"></us-plasma-ball>
        <us-hero-app [heading]="'Eighty percent before your coffee'" [subheading]="'350 kW chargers every forty miles on the motorway, with roofs, toilets and plug-and-charge. They work, 99.4% of the time.'" [screens]="screens" [rating]="'4.8 from 22,000 drivers'"></us-hero-app>
      </div>
      <div data-slot="template-section"><us-stats-counters [heading]="'The network today'" [subtitle]="'Live from 412 hubs.'" [items]="numbers"></us-stats-counters></div>
      <div data-slot="template-section"><us-features-scroll [heading]="'Plan, plug, go'" [subheading]="'Scroll through a trip to Edinburgh.'" [items]="story"></us-features-scroll></div>
      <div data-slot="template-section"><us-features-compare [heading]="'Charging that just works'" [subheading]="'Volta against the average public network.'" [us]="'Volta'" [them]="'Others'" [rows]="versus"></us-features-compare></div>
      <div data-slot="template-section"><us-pricing-toggle [title]="'Pay as you go, or save'" [subtitle]="'Membership pays for itself in two charges.'" [plans]="plans"></us-pricing-toggle></div>
      <div data-slot="template-section" data-backdrop="liquid-chrome">
        <us-liquid-chrome [speed]="0.5"></us-liquid-chrome>
        <us-cta-download [heading]="'Your car, recognised at the bay'" [subheading]="'Set up plug and charge once; never tap a screen again.'" [app]="'Volta'" [version]="'4.6'" [platforms]="platforms"></us-cta-download>
      </div>
      <div data-slot="template-section"><us-footer-newsletter [brand]="'Volta'" [tagline]="'Fast charging that works.'" [columns]="footer" [note]="'Powered by wind and sun'" [heading]="'Get the monthly drop'" [text]="'New components, blocks and the stories behind them. One email a month.'"></us-footer-newsletter></div>
    </main>
  `,
})
export class EvChargingPage {
  protected readonly footer = footer
  protected readonly numbers = numbers
  protected readonly plans = plans
  protected readonly platforms = platforms
  protected readonly screens = screens
  protected readonly story = story
  protected readonly versus = versus
  protected readonly themeStyle = themeStyle
}
