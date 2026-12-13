// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Lanterns } from '@registry/angular/lanterns'

@Component({
  selector: 'demo-lanterns--colors',
  imports: [Lanterns],
  template: `
    <us-lanterns [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="scene-label">Release a lantern</strong></us-lanterns>
  `,
})
export class Example {

}
