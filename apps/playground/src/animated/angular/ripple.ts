// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ripple } from '@registry/angular/ripple'

@Component({
  selector: 'demo-ripple',
  imports: [Ripple],
  template: `
    <div class="demo-scene scene-deploy">
      <span class="scene-who"><b>Hold to confirm</b><small>Deletes 14 archived projects</small></span>
      <uv-ripple><button type="button" data-slot="button" data-variant="solid">Press and hold</button></uv-ripple>
    </div>
  `,
})
export class Example {

}
