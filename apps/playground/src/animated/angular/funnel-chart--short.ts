// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FunnelChart } from '@registry/angular/funnel-chart'
import { signupFunnel, shuffleFunnel } from '../items'

@Component({
  selector: 'demo-funnel-chart--short',
  imports: [FunnelChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Sign-up funnel</small><b>3.0%</b></span><em class="scene-delta">↑ 0.4 pts</em><span class="scene-range">Visit to paid</span></div>
      <div data-slot="stack">
        <us-funnel-chart [data]="data()"></us-funnel-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleFunnel(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly signupFunnel = signupFunnel
  protected readonly shuffleFunnel = shuffleFunnel
  protected readonly data = signal(signupFunnel.slice(0, 3))
}
