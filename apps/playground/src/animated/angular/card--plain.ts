// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Card } from '@registry/angular/card'

@Component({
  selector: 'demo-card--plain',
  imports: [Card],
  template: `
    <uv-card><p class="card-demo">12 new subscribers, 3 cancellations.</p><span slot="title">Weekly report</span><span slot="description">Sent every Monday</span></uv-card>
  `,
})
export class Example {

}
