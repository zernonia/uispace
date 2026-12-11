// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ApiExplorer } from '@registry/angular/api-explorer'
import { useLog } from '../../components/angular/log'
import { endpoints } from '../items'

@Component({
  selector: 'demo-api-explorer',
  imports: [ApiExplorer],
  template: `
    <uv-api-explorer [heading]="'Try the API'" [subheading]="'Real requests, fake data.'" [endpoints]="endpoints" (send)="onSend($event)"></uv-api-explorer>
  `,
})
export class Example {
  protected readonly endpoints = endpoints
  protected readonly log = useLog()
  protected onSend(e: any) {
    this.log(`Sent ${e.id}`)
  }
}
