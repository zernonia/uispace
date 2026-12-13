// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PaperBoat } from '@registry-pro/angular/paper-boat'

@Component({
  selector: 'demo-paper-boat--colors',
  imports: [PaperBoat],
  template: `
    <us-paper-boat [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Make it rain</strong></us-paper-boat>
  `,
})
export class Example {

}
