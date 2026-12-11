// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Loader } from '@registry/angular/loader'
import { LOADER_CYCLE } from '../items'

@Component({
  selector: 'demo-loader--large',
  imports: [Loader],
  template: `
    <div class="demo-scene scene-loaders scene-cycle">
      <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
      <div data-slot="stack">
        <uv-loader [variant]="variant()" [size]="'lg'"></uv-loader>
        <div data-slot="controls"><button type="button" (click)="variant.set(LOADER_CYCLE[(LOADER_CYCLE.indexOf(variant()) + 1) % LOADER_CYCLE.length])">Next style</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly LOADER_CYCLE = LOADER_CYCLE
  protected readonly variant = signal('bounce-dots')
}
