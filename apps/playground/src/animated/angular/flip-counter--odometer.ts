// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FlipCounter } from '@registry/angular/flip-counter'

@Component({
  selector: 'demo-flip-counter--odometer',
  imports: [FlipCounter],
  template: `
    <div class="demo-scene scene-flips">
      <span class="scene-who"><b>Halden II</b><small>Kilometres since she was built</small></span>
      <div data-slot="stack">
        <us-flip-counter [value]="raised()" [label]="'Kilometres'" [trailing]="'km'" [digits]="6" [separator]="''"></us-flip-counter>
        <div data-slot="controls"><button type="button" (click)="raised.set(raised() + 9)">A crossing</button><button type="button" (click)="raised.set(raised() + 1840)">A season</button><button type="button" (click)="raised.set(raised() - 9)">Back a trip</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly raised = signal(48213)
}
