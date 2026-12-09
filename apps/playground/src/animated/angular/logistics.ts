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
import { DotField } from '@registry-pro/angular/dot-field'
import { carriers, footer, included, menus, numbers, results, steps, volume, themeStyle } from '../template-content/logistics'

// Freight forwarder: Meridian Freight, shipping with live tracking: a globe turning behind the hero, carriers, numbers that count up, the journey told as you scroll, a customer story, volume pricing and a field of dots.
@Component({
  selector: 'demo-logistics',
  imports: [NavbarMega, HeroCentered, LogosCycle, StatsCounters, FeaturesScroll, CaseStudy, PricingSlider, CtaEmail, FooterColumns, Globe, DotField],
  template: `
    <div data-slot="template-page">
      <main data-template="logistics" data-uv-scheme="dark" data-template-look="guides" [attr.style]="themeStyle">
        <div data-slot="template-section"><uv-navbar-mega [brand]="'Meridian'" [menus]="menus" [links]="['Pricing', 'Track']" [cta]="'Get a quote'"></uv-navbar-mega></div>
        <div data-slot="template-section" data-backdrop="globe">
          <uv-globe [speed]="0.5"></uv-globe>
          <uv-hero-centered [badge]="'Live tracking on every container'" [title]="'Ship anywhere, and know where it is'" [subtitle]="'Ocean, air and rail across 142 ports, with customs filed for you and a real person who answers the phone.'" [primary]="'Get a quote'" [secondary]="'Track a shipment'"></uv-hero-centered>
        </div>
        <div data-slot="template-section"><uv-logos-cycle [heading]="'Booking space with'" [logos]="carriers"></uv-logos-cycle></div>
        <div data-slot="template-section"><uv-stats-counters [heading]="'This year on Meridian'" [subtitle]="'Updated every Monday.'" [items]="numbers"></uv-stats-counters></div>
        <div data-slot="template-section"><uv-features-scroll [heading]="'From quote to quayside'" [subheading]="'Scroll through a shipment.'" [items]="steps"></uv-features-scroll></div>
        <div data-slot="template-section"><uv-case-study [company]="'Oakleaf Home'" [quote]="'We ship 900 containers a year from Asia. Meridian cut late deliveries by forty percent and nobody chases paperwork any more.'" [author]="'Grace Lin'" [byline]="'Head of supply chain, Oakleaf Home'" [metrics]="results" [hue]="220"></uv-case-study></div>
        <div data-slot="template-section"><uv-pricing-slider [title]="'Platform pricing'" [subtitle]="'Freight is quoted per shipment. The platform is priced by volume.'" [unit]="'shipments a year'" [stops]="volume" [index]="1" [features]="included"></uv-pricing-slider></div>
        <div data-slot="template-section" data-backdrop="dot-field">
          <uv-dot-field></uv-dot-field>
          <uv-cta-email [title]="'Rates move. We tell you first.'" [subtitle]="'A weekly note on freight rates and port delays.'" [placeholder]="'you@company.com'" [button]="'Subscribe'"></uv-cta-email>
        </div>
        <div data-slot="template-section"><uv-footer-columns [brand]="'Meridian Freight'" [tagline]="'Shipping you can see.'" [columns]="footer" [legal]="'© 2026 Meridian Freight Ltd.'"></uv-footer-columns></div>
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
