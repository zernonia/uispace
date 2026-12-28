// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { VirtualList } from '@registry/angular/virtual-list'
import { harbourLog } from '../items'

@Component({
  selector: 'demo-virtual-list',
  imports: [VirtualList],
  template: `
    <div data-slot="stack">
      <us-virtual-list [items]="harbourLog" [show]="place()" [label]="'Harbour log, ten thousand entries'"></us-virtual-list>
      <div data-slot="controls"><button type="button" (click)="place.set('log-0')">First</button><button type="button" (click)="place.set('log-4999')">Entry 5,000</button><button type="button" (click)="place.set('log-9999')">Last</button></div>
    </div>
  `,
})
export class Example {
  protected readonly harbourLog = harbourLog
  protected readonly place = signal('')
}
