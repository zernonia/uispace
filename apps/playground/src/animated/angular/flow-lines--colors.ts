// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FlowLines } from '@registry-pro/angular/flow-lines'

@Component({
  selector: 'demo-flow-lines--colors',
  imports: [FlowLines],
  template: `
    <uv-flow-lines [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Stir the current</strong></uv-flow-lines>
  `,
})
export class Example {

}
