// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { NavbarMega } from '@registry/angular/navbar-mega'
import { HeroCentered } from '@registry/angular/hero-centered'
import { LogosCycle } from '@registry/angular/logos-cycle'
import { StatsCounters } from '@registry/angular/stats-counters'
import { FeaturesScroll } from '@registry/angular/features-scroll'
import { CaseStudy } from '@registry/angular/case-study'
import { PricingSlider } from '@registry/angular/pricing-slider'
import { CtaEmail } from '@registry/angular/cta-email'
import { FooterColumns } from '@registry/angular/footer-columns'
import { Globe } from '@registry-pro/angular/globe'
import { DotField } from '@registry/angular/dot-field'
import { carriers, footer, included, menus, numbers, results, steps, volume, themeStyle } from '../template-content/logistics'

// Freight forwarder: Meridian Freight, shipping with live tracking: a globe turning behind the hero, carriers, numbers that count up, the journey told as you scroll, a customer story, volume pricing and a field of dots.
@Component({
  selector: 'demo-logistics',
  imports: [NavbarMega, HeroCentered, LogosCycle, StatsCounters, FeaturesScroll, CaseStudy, PricingSlider, CtaEmail, FooterColumns, Globe, DotField],
  template: `
    <div data-slot="template-page">
      <main data-template="logistics" data-us="" data-us-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><us-navbar-mega [brand]="'Meridian'" [menus]="menus" [links]="['Pricing', 'Track']" [cta]="'Get a quote'"></us-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="globe">
          <us-globe [speed]="0.5"></us-globe>
          <us-hero-centered [title]="'Ship anywhere, and know where it is'" [badge]="'Live tracking on every container'" [subtitle]="'Ocean, air and rail across 142 ports, with customs filed for you and a real person who answers the phone.'" [primary]="'Get a quote'" [secondary]="'Track a shipment'"></us-hero-centered>
        </div>
        <div data-slot="template-section"><us-logos-cycle [logos]="carriers" [heading]="'Booking space with'"></us-logos-cycle></div>
        <div data-slot="template-section"><us-stats-counters [items]="numbers" [heading]="'This year on Meridian'" [subtitle]="'Updated every Monday.'"></us-stats-counters></div>
        <div data-slot="template-section"><us-features-scroll [heading]="'From quote to quayside'" [items]="steps" [subheading]="'Scroll through a shipment.'"></us-features-scroll></div>
        <div data-slot="template-section"><us-case-study [company]="'Oakleaf Home'" [quote]="'We ship 900 containers a year from Asia. Meridian cut late deliveries by forty percent and nobody chases paperwork any more.'" [author]="'Grace Lin'" [metrics]="results" [byline]="'Head of supply chain, Oakleaf Home'" [hue]="220"></us-case-study></div>
        <div data-slot="template-section"><us-pricing-slider [title]="'Platform pricing'" [unit]="'shipments a year'" [stops]="volume" [subtitle]="'Freight is quoted per shipment. The platform is priced by volume.'" [index]="1" [features]="included"></us-pricing-slider></div>
        <div data-slot="template-section" data-backdrop="dot-field">
          <us-dot-field></us-dot-field>
          <us-cta-email [title]="'Rates move. We tell you first.'" [subtitle]="'A weekly note on freight rates and port delays.'" [placeholder]="'you@company.com'" [button]="'Subscribe'"></us-cta-email>
        </div>
        <div data-slot="template-section"><us-footer-columns [brand]="'Meridian Freight'" [columns]="footer" [tagline]="'Shipping you can see.'" [legal]="'© 2026 Meridian Freight Ltd.'"></us-footer-columns></div>
      </main>
    </div>
  `,
})
export class Example {
  protected readonly carriers = carriers
  protected readonly footer = footer
  protected readonly included = included
  protected readonly menus = menus
  protected readonly numbers = numbers
  protected readonly results = results
  protected readonly steps = steps
  protected readonly volume = volume
  protected readonly themeStyle = themeStyle
}
