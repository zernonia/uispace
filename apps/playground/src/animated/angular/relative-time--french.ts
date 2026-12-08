// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RelativeTime } from '@registry/angular/relative-time'
import { hoursAgo } from '../items'

@Component({
  selector: 'demo-relative-time--french',
  imports: [RelativeTime],
  template: `
    <div data-slot="stack">
      <uv-relative-time [date]="date()" [locale]="'fr'"></uv-relative-time>
      <div data-slot="controls"><button type="button" (click)="date.set(Date.now())">Now</button><button type="button" (click)="date.set(hoursAgo(3))">3 h ago</button><button type="button" (click)="date.set(hoursAgo(170))">Last week</button></div>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly hoursAgo = hoursAgo
  protected readonly date = signal(Date.now() - 4000)
}
