// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ScrollStack } from '@registry/angular/scroll-stack'
import { stackCards } from '../items'

@Component({
  selector: 'demo-scroll-stack',
  imports: [ScrollStack],
  template: `
    <div class="demo-scene scene-scroll" role="region" aria-label="Scroll here" tabindex="0">
      <us-scroll-stack [items]="stackCards" [label]="'A day in Kyoto'"></us-scroll-stack>
    </div>
  `,
})
export class Example {
  protected readonly stackCards = stackCards
}
