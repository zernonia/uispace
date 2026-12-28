// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FlipCounter } from '@registry/angular/flip-counter'

@Component({
  selector: 'demo-flip-counter',
  imports: [FlipCounter],
  template: `
    <div class="demo-scene scene-flips">
      <span class="scene-who"><b>For the new lifeboat</b><small>Raised so far, by 312 people</small></span>
      <div data-slot="stack">
        <us-flip-counter [value]="raised()" [from]="16900" [leading]="'€'" [label]="'Raised so far'"></us-flip-counter>
        <div data-slot="controls"><button type="button" (click)="raised.set(raised() + 5)">Give €5</button><button type="button" (click)="raised.set(raised() + 250)">Give €250</button><button type="button" (click)="raised.set(18460)">Start again</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly raised = signal(18460)
}
