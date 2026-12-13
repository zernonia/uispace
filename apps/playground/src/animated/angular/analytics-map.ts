// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AnalyticsMap } from '@registry/angular/analytics-map'
import { useLog } from '../../components/angular/log'
import { worldLand, liveVisitors, visitorCountries, visitorDevices, visitorFigures } from '../items'

@Component({
  selector: 'demo-analytics-map',
  imports: [AnalyticsMap],
  template: `
    <us-analytics-map [heading]="'Who’s on the site'" [subheading]="'Live visitors, where they are and what they use.'" [geo]="worldLand" [visitors]="liveVisitors" [countries]="visitorCountries" [devices]="visitorDevices" [figures]="visitorFigures" (visit)="onVisit($event)"></us-analytics-map>
  `,
})
export class Example {
  protected readonly worldLand = worldLand
  protected readonly liveVisitors = liveVisitors
  protected readonly visitorCountries = visitorCountries
  protected readonly visitorDevices = visitorDevices
  protected readonly visitorFigures = visitorFigures
  protected readonly log = useLog()
  protected onVisit(e: any) {
    this.log(`Visitor in ${e.id}`)
  }
}
