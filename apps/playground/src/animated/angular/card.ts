// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Card } from '@registry/angular/card'

@Component({
  selector: 'demo-card',
  imports: [Card],
  template: `
    <uv-card><p class="card-demo">One purchase, lifetime updates, and new scenes as they ship.</p><span slot="title">Upgrade to Pro</span><span slot="description">50 WebGL scenes, every framework.</span><span slot="action" data-slot="badge" data-variant="solid">$99</span><button slot="footer" data-slot="button" type="button">Get Pro</button></uv-card>
  `,
})
export class Example {

}
