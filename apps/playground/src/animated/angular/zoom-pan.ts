// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ZoomPan } from '@registry/angular/zoom-pan'

@Component({
  selector: 'demo-zoom-pan',
  imports: [ZoomPan],
  template: `
    <div class="demo-scene scene-canvas">
      <uv-zoom-pan [controls]="true" [maxScale]="6"><img class="zoom-pan-demo" src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=2000&q=75" alt="Yasaka pagoda above the rooftops of Kyoto" width="2000" height="1333" decoding="async" draggable="false" /></uv-zoom-pan>
    </div>
  `,
})
export class Example {

}
