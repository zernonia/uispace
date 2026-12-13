// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Loader } from '@registry/angular/loader'
import { LOADER_CYCLE } from '../items'

@Component({
  selector: 'demo-loader--text',
  imports: [Loader],
  template: `
    <div class="demo-scene scene-loaders scene-cycle">
      <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
      <us-loader [variant]="variant()" [text]="'Thinking it through'"></us-loader>
    </div>
  `,
})
export class Example {
  protected readonly LOADER_CYCLE = LOADER_CYCLE
  protected readonly variant = signal('text-shimmer')
}
