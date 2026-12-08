// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ButtonGroup } from '@registry/angular/button-group'

@Component({
  selector: 'demo-button-group',
  imports: [ButtonGroup],
  template: `
    <div data-slot="stack">
      <uv-button-group [orientation]="orientation()"><div class="group-demo"><button data-slot="button" data-variant="outline" type="button">Archive</button><button data-slot="button" data-variant="outline" type="button">Report</button><button data-slot="button" data-variant="outline" type="button">Snooze</button></div></uv-button-group>
      <div data-slot="controls"><button type="button" (click)="orientation.set(orientation() === 'horizontal' ? 'vertical' : 'horizontal')">Flip</button></div>
    </div>
  `,
})
export class Example {
  protected readonly orientation = signal('horizontal')
}
