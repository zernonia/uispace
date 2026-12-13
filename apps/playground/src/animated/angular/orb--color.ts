// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Orb } from '@registry-pro/angular/orb'

@Component({
  selector: 'demo-orb--color',
  imports: [Orb],
  template: `
    <us-orb [color]="'#f472b6'"></us-orb>
  `,
})
export class Example {

}
