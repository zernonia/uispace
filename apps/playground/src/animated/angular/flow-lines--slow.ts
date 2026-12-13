// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FlowLines } from '@registry/angular/flow-lines'

@Component({
  selector: 'demo-flow-lines--slow',
  imports: [FlowLines],
  template: `
    <us-flow-lines [speed]="0.3"><strong class="scene-label">Stir the current</strong></us-flow-lines>
  `,
})
export class Example {

}
