// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OrigamiCrane } from '@registry-pro/angular/origami-crane'

@Component({
  selector: 'demo-origami-crane--colors',
  imports: [OrigamiCrane],
  template: `
    <uv-origami-crane [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Fly with it</strong></uv-origami-crane>
  `,
})
export class Example {

}
