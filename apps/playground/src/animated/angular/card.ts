// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Card } from '@registry/angular/card'

@Component({
  selector: 'demo-card',
  imports: [Card],
  template: `
    <uv-card><p class="card-demo">Ten seats, shared libraries and a private Figma kit.</p><span slot="title">Upgrade to Team</span><span slot="description">Shared libraries for everyone, every framework.</span><span slot="action" data-slot="badge" data-variant="solid">$24</span><button slot="footer" data-slot="button" type="button">Upgrade</button></uv-card>
  `,
})
export class Example {

}
