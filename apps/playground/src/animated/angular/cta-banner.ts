// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaBanner } from '@registry/angular/cta-banner'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-cta-banner',
  imports: [CtaBanner],
  template: `
    <us-cta-banner [title]="'Ship motion you’re proud of'" [subtitle]="'Start with the open components today. Copy a block, change the words, ship it.'" [primary]="'Start building'" [secondary]="'Talk to us'" (action)="onAction($event)"></us-cta-banner>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
}
