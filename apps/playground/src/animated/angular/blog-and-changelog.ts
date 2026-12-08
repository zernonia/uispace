// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Example as B0 } from './navbar'
import { Example as B1 } from './blog-grid'
import { Example as B2 } from './changelog-timeline'
import { Example as B3 } from './cta-email'
import { Example as B4 } from './footer-columns'

@Component({
  selector: 'demo-blog-and-changelog',
  imports: [B0, B1, B2, B3, B4],
  template: `
    <div data-slot="template-page">
      <demo-navbar></demo-navbar>
      <demo-blog-grid></demo-blog-grid>
      <demo-changelog-timeline></demo-changelog-timeline>
      <demo-cta-email></demo-cta-email>
      <demo-footer-columns></demo-footer-columns>
    </div>
  `,
})
export class Example {}
