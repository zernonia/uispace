// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { JsonViewer } from '@registry/angular/json-viewer'
import { jsonSample } from '../items'

@Component({
  selector: 'demo-json-viewer--expanded',
  imports: [JsonViewer],
  template: `
    <uv-json-viewer [data]="jsonSample" [expand]="5" [label]="'response'"></uv-json-viewer>
  `,
})
export class Example {
  protected readonly jsonSample = jsonSample
}
