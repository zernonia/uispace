// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Example as B0 } from './navbar'
import { Example as B1 } from './hero-split'
import { Example as B2 } from './stats-counters'
import { Example as B3 } from './team-grid'
import { Example as B4 } from './logos-cycle'
import { Example as B5 } from './contact-form'
import { Example as B6 } from './footer-columns'

@Component({
  selector: 'demo-company',
  imports: [B0, B1, B2, B3, B4, B5, B6],
  template: `
    <div data-slot="template-page">
      <demo-navbar></demo-navbar>
      <demo-hero-split></demo-hero-split>
      <demo-stats-counters></demo-stats-counters>
      <demo-team-grid></demo-team-grid>
      <demo-logos-cycle></demo-logos-cycle>
      <demo-contact-form></demo-contact-form>
      <demo-footer-columns></demo-footer-columns>
    </div>
  `,
})
export class Example {}
