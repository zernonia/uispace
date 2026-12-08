// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Example as B0 } from './banner-announcement'
import { Example as B1 } from './navbar'
import { Example as B2 } from './hero-rotating'
import { Example as B3 } from './logos-marquee'
import { Example as B4 } from './features-tabs'
import { Example as B5 } from './stats-cards'
import { Example as B6 } from './testimonials-carousel'
import { Example as B7 } from './pricing-toggle'
import { Example as B8 } from './faq-split'
import { Example as B9 } from './cta-banner'
import { Example as B10 } from './footer-columns'

@Component({
  selector: 'demo-saas-landing',
  imports: [B0, B1, B2, B3, B4, B5, B6, B7, B8, B9, B10],
  template: `
    <div data-slot="template-page">
      <demo-banner-announcement></demo-banner-announcement>
      <demo-navbar></demo-navbar>
      <demo-hero-rotating></demo-hero-rotating>
      <demo-logos-marquee></demo-logos-marquee>
      <demo-features-tabs></demo-features-tabs>
      <demo-stats-cards></demo-stats-cards>
      <demo-testimonials-carousel></demo-testimonials-carousel>
      <demo-pricing-toggle></demo-pricing-toggle>
      <demo-faq-split></demo-faq-split>
      <demo-cta-banner></demo-cta-banner>
      <demo-footer-columns></demo-footer-columns>
    </div>
  `,
})
export class Example {}
