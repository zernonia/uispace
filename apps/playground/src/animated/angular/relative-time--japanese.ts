// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { RelativeTime } from '@registry/angular/relative-time'
import { hoursAgo } from '../items'

@Component({
  selector: 'demo-relative-time--japanese',
  imports: [RelativeTime],
  template: `
    <div class="demo-scene scene-comment">
      <span class="scene-avatar" data-who="ava"></span><b>Ava Lim</b>
      <div data-slot="stack">
        <us-relative-time [date]="date()" [locale]="'ja'"></us-relative-time>
        <div data-slot="controls"><button type="button" (click)="date.set(Date.now())">Now</button><button type="button" (click)="date.set(hoursAgo(3))">3 h ago</button><button type="button" (click)="date.set(hoursAgo(170))">Last week</button></div>
      </div>
      <p class="scene-text">Looks great on mobile too. Shipping it after lunch.</p>
    </div>
  `,
})
export class Example {
  protected readonly Date = Date
  protected readonly hoursAgo = hoursAgo
  protected readonly date = signal(Date.now() - 4000)
}
