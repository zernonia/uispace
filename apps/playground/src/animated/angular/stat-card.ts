// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { StatCard } from '@registry/angular/stat-card'

@Component({
  selector: 'demo-stat-card',
  imports: [StatCard],
  template: `
    <us-stat-card [label]="'Monthly revenue'" [value]="48210" [previous]="42380" [format]="'currency'" [points]="[31, 34, 33, 38, 36, 41, 39, 44, 43, 48]"></us-stat-card>
  `,
})
export class Example {

}
