// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AnimatedBeam } from '@registry/angular/animated-beam'
import { beamFrom, beamTo, beamFromMore } from '../items'

@Component({
  selector: 'demo-animated-beam--more',
  imports: [AnimatedBeam],
  template: `
    <uv-animated-beam [from]="beamFromMore" [to]="beamTo" [hub]="'uiverse'"></uv-animated-beam>
  `,
})
export class Example {
  protected readonly beamFrom = beamFrom
  protected readonly beamTo = beamTo
  protected readonly beamFromMore = beamFromMore
}
