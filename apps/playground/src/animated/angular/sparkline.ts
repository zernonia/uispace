// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sparkline } from '@registry/angular/sparkline'
import { sparkSets } from '../items'

@Component({
  selector: 'demo-sparkline',
  imports: [Sparkline],
  template: `
    <uv-sparkline [data]="sparkSets[0]" [label]="'Signups this week'"></uv-sparkline>
  `,
})
export class Example {
  protected readonly sparkSets = sparkSets
}
