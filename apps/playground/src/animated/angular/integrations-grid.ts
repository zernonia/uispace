// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { IntegrationsGrid } from '@registry/angular/integrations-grid'
import { useLog } from '../../components/angular/log'
import { integrations } from '../items'

@Component({
  selector: 'demo-integrations-grid',
  imports: [IntegrationsGrid],
  template: `
    <us-integrations-grid [title]="'Works with your stack'" [subtitle]="'Connect the tools your team already uses.'" [items]="integrations" (connect)="onConnect($event)"></us-integrations-grid>
  `,
})
export class Example {
  protected readonly integrations = integrations
  protected readonly log = useLog()
  protected onConnect(e: any) {
    this.log(`${e.connected ? "Connected" : "Disconnected"} ${e.id}`)
  }
}
