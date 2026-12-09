// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Lanterns } from '@registry-pro/angular/lanterns'

@Component({
  selector: 'demo-lanterns--colors',
  imports: [Lanterns],
  template: `
    <uv-lanterns [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Release a lantern</strong></uv-lanterns>
  `,
})
export class Example {

}
