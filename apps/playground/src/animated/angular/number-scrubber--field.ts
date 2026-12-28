// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { NumberScrubber } from '@registry/angular/number-scrubber'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-number-scrubber--field',
  imports: [NumberScrubber],
  template: `
    <us-number-scrubber [value]="turn()" [min]="0" [max]="42" [label]="'Corners'" [unit]="'px'" (commit)="onCommit($event)"><div class="glow-box"><i></i></div></us-number-scrubber>
  `,
})
export class Example {
  protected readonly turn = signal(18)
  protected readonly log = useLog()
  protected onCommit(e: any) {
    this.log(`${e.value}px`)
  }
}
