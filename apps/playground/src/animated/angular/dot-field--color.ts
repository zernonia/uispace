// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DotField } from '@registry-pro/angular/dot-field'

@Component({
  selector: 'demo-dot-field--color',
  imports: [DotField],
  template: `
    <uv-dot-field [color]="'#f472b6'"><strong class="pro-label">Click anywhere</strong></uv-dot-field>
  `,
})
export class Example {

}
