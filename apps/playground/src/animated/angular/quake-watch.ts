// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { QuakeWatch } from '@registry/angular/quake-watch'
import { useLog } from '../../components/angular/log'
import { quakes } from '../items'

@Component({
  selector: 'demo-quake-watch',
  imports: [QuakeWatch],
  template: `
    <us-quake-watch [heading]="'Earthquakes this month'" [subheading]="'Magnitude 4.5 and up, along the plate edges.'" [points]="quakes" (filter)="onFilter($event)"></us-quake-watch>
  `,
})
export class Example {
  protected readonly quakes = quakes
  protected readonly log = useLog()
  protected onFilter(e: any) {
    this.log(`Magnitude ${e.minimum}+`)
  }
}
