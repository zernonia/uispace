// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Example as B0 } from './navbar'
import { Example as B1 } from './hero-terminal'
import { Example as B2 } from './features-steps'
import { Example as B3 } from './features-bento'
import { Example as B4 } from './integrations-grid'
import { Example as B5 } from './pricing-slider'
import { Example as B6 } from './testimonials-grid'
import { Example as B7 } from './cta-email'
import { Example as B8 } from './footer-columns'

@Component({
  selector: 'demo-developer-tool',
  imports: [B0, B1, B2, B3, B4, B5, B6, B7, B8],
  template: `
    <div data-slot="template-page">
      <demo-navbar></demo-navbar>
      <demo-hero-terminal></demo-hero-terminal>
      <demo-features-steps></demo-features-steps>
      <demo-features-bento></demo-features-bento>
      <demo-integrations-grid></demo-integrations-grid>
      <demo-pricing-slider></demo-pricing-slider>
      <demo-testimonials-grid></demo-testimonials-grid>
      <demo-cta-email></demo-cta-email>
      <demo-footer-columns></demo-footer-columns>
    </div>
  `,
})
export class Example {}
