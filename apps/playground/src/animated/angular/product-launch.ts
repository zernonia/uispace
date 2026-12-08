// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Example as B0 } from './banner-announcement'
import { Example as B1 } from './navbar'
import { Example as B2 } from './hero-centered'
import { Example as B3 } from './cta-countdown'
import { Example as B4 } from './features-alternating'
import { Example as B5 } from './testimonials-marquee'
import { Example as B6 } from './faq-search'
import { Example as B7 } from './footer-columns'

@Component({
  selector: 'demo-product-launch',
  imports: [B0, B1, B2, B3, B4, B5, B6, B7],
  template: `
    <div data-slot="template-page">
      <demo-banner-announcement></demo-banner-announcement>
      <demo-navbar></demo-navbar>
      <demo-hero-centered></demo-hero-centered>
      <demo-cta-countdown></demo-cta-countdown>
      <demo-features-alternating></demo-features-alternating>
      <demo-testimonials-marquee></demo-testimonials-marquee>
      <demo-faq-search></demo-faq-search>
      <demo-footer-columns></demo-footer-columns>
    </div>
  `,
})
export class Example {}
