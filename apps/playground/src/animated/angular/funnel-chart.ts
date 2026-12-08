// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FunnelChart } from '@registry/angular/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

@Component({
  selector: 'demo-funnel-chart',
  imports: [FunnelChart],
  template: `
    <div data-slot="stack">
      <uv-funnel-chart [data]="data()"></uv-funnel-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffleFunnel(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly signupFunnel = signupFunnel
  protected readonly shuffleFunnel = shuffleFunnel
  protected readonly data = signal(signupFunnel)
}
