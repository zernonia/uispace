// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FlowLines } from '@registry-pro/angular/flow-lines'

@Component({
  selector: 'demo-flow-lines--slow',
  imports: [FlowLines],
  template: `
    <uv-flow-lines [speed]="0.3"><strong class="pro-label">Stir the current</strong></uv-flow-lines>
  `,
})
export class Example {

}
