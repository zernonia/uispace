// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroSplit } from '@registry/angular/hero-split'
import { useLog } from '../../components/angular/log'
import { heroPoints } from '../items'

@Component({
  selector: 'demo-hero-split',
  imports: [HeroSplit],
  template: `
    <us-hero-split [title]="'Ship the interface your product deserves'" [subtitle]="'Copy a block, keep the motion. Every piece works in six frameworks.'" [points]="heroPoints" [cta]="'Start building'" (action)="onAction($event)"></us-hero-split>
  `,
})
export class Example {
  protected readonly heroPoints = heroPoints
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log('Started')
  }
}
