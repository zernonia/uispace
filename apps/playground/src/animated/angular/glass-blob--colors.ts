// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { GlassBlob } from '@registry-pro/angular/glass-blob'

@Component({
  selector: 'demo-glass-blob--colors',
  imports: [GlassBlob],
  template: `
    <us-glass-blob [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Hover, then hold</strong></us-glass-blob>
  `,
})
export class Example {

}
