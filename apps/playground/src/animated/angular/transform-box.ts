// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TransformBox } from '@registry/angular/transform-box'
import { boardItems } from '../items'

@Component({
  selector: 'demo-transform-box',
  imports: [TransformBox],
  template: `
    <div class="demo-scene scene-canvas">
      <uv-transform-box [items]="boardItems"></uv-transform-box>
    </div>
  `,
})
export class Example {
  protected readonly boardItems = boardItems
}
