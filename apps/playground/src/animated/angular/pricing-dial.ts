// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PricingDial } from '@registry/angular/pricing-dial'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-pricing-dial',
  imports: [PricingDial],
  template: `
    <uv-pricing-dial [heading]="'Pay for the seats you use'" [subheading]="'Turn the dial.'" [perSeat]="12" (change)="onChange($event)"></uv-pricing-dial>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.seats} seats, ${e.total}`)
  }
}
