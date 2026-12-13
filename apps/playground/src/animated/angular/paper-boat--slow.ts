// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PaperBoat } from '@registry-pro/angular/paper-boat'

@Component({
  selector: 'demo-paper-boat--slow',
  imports: [PaperBoat],
  template: `
    <us-paper-boat [speed]="0.3"><strong class="pro-label">Make it rain</strong></us-paper-boat>
  `,
})
export class Example {

}
