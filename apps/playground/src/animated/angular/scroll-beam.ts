// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ScrollBeam } from '@registry/angular/scroll-beam'
import { useLog } from '../../components/angular/log'
import { beamStops } from '../items'

@Component({
  selector: 'demo-scroll-beam',
  imports: [ScrollBeam],
  template: `
    <div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
      <us-scroll-beam [stops]="beamStops" [label]="'From grape to glass'" (reach)="onReach($event)"></us-scroll-beam>
    </div>
  `,
})
export class Example {
  protected readonly beamStops = beamStops
  protected readonly log = useLog()
  protected onReach(e: any) {
    this.log(`Reached stop ${e.index + 1}`)
  }
}
