// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PricingSingle } from '@registry/angular/pricing-single'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-pricing-single',
  imports: [PricingSingle],
  template: `
    <uv-pricing-single [plan]="'Team'" [text]="'Everything in uiverse Pro for the whole team: WebGL scenes, every block and template, and updates for as long as you stay.'" [monthly]="24" [yearly]="19" [features]="['All 240+ components', 'Every block and template', 'WebGL and Three.js scenes', 'Figma kit', 'Priority support']" (choose)="onChoose($event)"></uv-pricing-single>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChoose(e: any) {
    this.log(`${e.seats} seats, ${e.yearly ? "yearly" : "monthly"}: $${e.total}/mo`)
  }
}
