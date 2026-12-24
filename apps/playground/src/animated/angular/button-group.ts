// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ButtonGroup } from '@registry/angular/button-group'

@Component({
  selector: 'demo-button-group',
  imports: [ButtonGroup],
  template: `
    <div data-slot="stack">
      <us-button-group [orientation]="orientation()"><div class="group-demo"><button data-slot="button" data-variant="outline" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="#3b82f6"><path d="M4 8v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8"></path><path d="M3 4h18v4H3z"></path><path d="M10 12h4"></path></svg>Archive</button><button data-slot="button" data-variant="outline" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="#f43f5e"><path d="M5 21V4h11l-1.5 4L16 12H5"></path></svg>Report</button><button data-slot="button" data-variant="outline" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="#f59e0b"><path d="M12 7v5l3 2"></path><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"></path></svg>Snooze</button></div></us-button-group>
      <div data-slot="controls"><button type="button" (click)="orientation.set(orientation() === 'horizontal' ? 'vertical' : 'horizontal')">Flip</button></div>
    </div>
  `,
})
export class Example {
  protected readonly orientation = signal('horizontal')
}
