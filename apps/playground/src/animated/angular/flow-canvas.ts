// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { FlowCanvas } from '@registry/angular/flow-canvas'
import { flowNodes, flowEdges } from '../items'

@Component({
  selector: 'demo-flow-canvas',
  imports: [FlowCanvas],
  template: `
    <div class="demo-scene scene-flow">
      <uv-flow-canvas [nodes]="flowNodes" [edges]="flowEdges" [fitView]="true" [minimap]="true" [controls]="true"></uv-flow-canvas>
    </div>
  `,
})
export class Example {
  protected readonly flowNodes = flowNodes
  protected readonly flowEdges = flowEdges
}
