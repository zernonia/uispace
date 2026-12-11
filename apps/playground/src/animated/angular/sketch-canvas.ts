// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SketchCanvas } from '@registry/angular/sketch-canvas'

@Component({
  selector: 'demo-sketch-canvas',
  imports: [SketchCanvas],
  template: `
    <div class="demo-scene scene-canvas">
      <uv-sketch-canvas></uv-sketch-canvas>
    </div>
  `,
})
export class Example {

}
