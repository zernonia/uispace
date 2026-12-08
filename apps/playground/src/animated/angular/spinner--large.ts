// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Spinner } from '@registry/angular/spinner'

@Component({
  selector: 'demo-spinner--large',
  imports: [Spinner],
  template: `
    <div class="demo-scene scene-deploy">
      <span class="scene-who"><b>Deploying to production</b><small>Step 3 of 5 · building assets</small></span>
      <uv-spinner [size]="size()"></uv-spinner>
    </div>
  `,
})
export class Example {
  protected readonly size = signal('lg')
}
