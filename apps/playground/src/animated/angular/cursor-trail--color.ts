// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CursorTrail } from '@registry-pro/angular/cursor-trail'

@Component({
  selector: 'demo-cursor-trail--color',
  imports: [CursorTrail],
  template: `
    <us-cursor-trail [color]="'#f472b6'"><strong class="pro-label">Draw with the pointer</strong></us-cursor-trail>
  `,
})
export class Example {

}
