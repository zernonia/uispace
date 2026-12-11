// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DevIncident } from '@registry/angular/dev-incident'
import { useLog } from '../../components/angular/log'
import { incidentSteps, incidentLines, incidentResponders, incidentUpdates } from '../items'

@Component({
  selector: 'demo-dev-incident',
  imports: [DevIncident],
  template: `
    <uv-dev-incident [heading]="'Incident'" [subheading]="'Investigating since 09:12.'" [title]="'Elevated API errors in eu-west'" [steps]="incidentSteps" [current]="1" [lines]="incidentLines" [responders]="incidentResponders" [updates]="incidentUpdates" (resolve)="onResolve($event)"></uv-dev-incident>
  `,
})
export class Example {
  protected readonly incidentSteps = incidentSteps
  protected readonly incidentLines = incidentLines
  protected readonly incidentResponders = incidentResponders
  protected readonly incidentUpdates = incidentUpdates
  protected readonly log = useLog()
  protected onResolve(e: any) {
    this.log(`Resolved: ${e.title}`)
  }
}
