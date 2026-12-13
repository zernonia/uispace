// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { IntegrationHub } from '@registry/angular/integration-hub'
import { useLog } from '../../components/angular/log'
import { hubIntegrations, beamTo } from '../items'

@Component({
  selector: 'demo-integration-hub',
  imports: [IntegrationHub],
  template: `
    <us-integration-hub [heading]="'Connect your stack'" [subheading]="'Switch one on to see it flow.'" [integrations]="hubIntegrations" [hub]="'uispace'" [outputs]="beamTo" (toggle)="onToggle($event)"></us-integration-hub>
  `,
})
export class Example {
  protected readonly hubIntegrations = hubIntegrations
  protected readonly beamTo = beamTo
  protected readonly log = useLog()
  protected onToggle(e: any) {
    this.log(`${e.id}: ${e.on}`)
  }
}
