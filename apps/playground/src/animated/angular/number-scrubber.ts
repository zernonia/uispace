// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { NumberScrubber } from '@registry/angular/number-scrubber'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-number-scrubber',
  imports: [NumberScrubber],
  template: `
    <us-number-scrubber [value]="turn()" [min]="-45" [max]="45" [label]="'Straighten'" [unit]="'°'" [ruler]="true" (commit)="onCommit($event)"><div class="straighten" role="img" aria-label="A lighthouse coast, being straightened"><i></i></div></us-number-scrubber>
  `,
})
export class Example {
  protected readonly turn = signal(-6)
  protected readonly log = useLog()
  protected onCommit(e: any) {
    this.log(`${e.value}°`)
  }
}
