// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GlobeMap } from '@registry/angular/globe-map'
import { useLog } from '../../components/angular/log'
import { worldAtlas, offices, officeLinks, wholeNumber } from '../items'

@Component({
  selector: 'demo-globe-map--still',
  imports: [GlobeMap],
  template: `
    <div class="demo-scene scene-map scene-globe-map">
      <uv-globe-map [geo]="worldAtlas" [markers]="offices" [arcs]="officeLinks" [format]="wholeNumber" [still]="true" (select)="onSelect($event)"></uv-globe-map>
    </div>
  `,
})
export class Example {
  protected readonly worldAtlas = worldAtlas
  protected readonly offices = offices
  protected readonly officeLinks = officeLinks
  protected readonly wholeNumber = wholeNumber
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Facing ${e.id}`)
  }
}
