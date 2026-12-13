// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GlassBlob } from '@registry-pro/angular/glass-blob'

@Component({
  selector: 'demo-glass-blob--slow',
  imports: [GlassBlob],
  template: `
    <us-glass-blob [speed]="0.3"><strong class="pro-label">Hover, then hold</strong></us-glass-blob>
  `,
})
export class Example {

}
