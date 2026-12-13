// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FlowLines } from '@registry/angular/flow-lines'

@Component({
  selector: 'demo-flow-lines--colors',
  imports: [FlowLines],
  template: `
    <us-flow-lines [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Stir the current</strong></us-flow-lines>
  `,
})
export class Example {

}
