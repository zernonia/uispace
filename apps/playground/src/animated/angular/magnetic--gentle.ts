// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Magnetic } from '@registry/angular/magnetic'

@Component({
  selector: 'demo-magnetic--gentle',
  imports: [Magnetic],
  template: `
    <div class="demo-scene scene-canvas scene-photo">
      <p class="scene-hint">Move the pointer close: the button leans toward it</p>
      <us-magnetic [strength]="0.15"><button type="button" data-slot="button" data-variant="solid">Hover near me</button></us-magnetic>
    </div>
  `,
})
export class Example {

}
