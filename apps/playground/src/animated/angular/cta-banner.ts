// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CtaBanner } from '@registry/angular/cta-banner'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-cta-banner',
  imports: [CtaBanner],
  template: `
    <uv-cta-banner [title]="'Ship motion you’re proud of'" [subtitle]="'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.'" [primary]="'Start building'" [secondary]="'Talk to us'" (action)="onAction($event)"></uv-cta-banner>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
}
