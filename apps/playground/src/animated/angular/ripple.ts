// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Ripple } from '@registry/angular/ripple'

@Component({
  selector: 'demo-ripple',
  imports: [Ripple],
  template: `
    <div class="demo-scene scene-deploy">
      <span class="scene-who"><b>Hold to confirm</b><small>Deletes 14 archived projects</small></span>
      <us-ripple><button type="button" data-slot="button" data-variant="destructive">Press and hold</button></us-ripple>
    </div>
  `,
})
export class Example {

}
