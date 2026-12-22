// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeroAnswer } from '@registry/angular/hero-answer'
import { useLog } from '../../components/angular/log'
import { answerQuestions } from '../items'

@Component({
  selector: 'demo-hero-answer',
  imports: [HeroAnswer],
  template: `
    <us-hero-answer [heading]="'Research that cites its sources'" [subheading]="'Every sentence links to the line it came from. Point at a number and check.'" [primary]="'Ask your own question'" [note]="'Five reports a month, free.'" [questions]="answerQuestions" (action)="onAction($event)" (source)="onSource($event)"></us-hero-answer>
  `,
})
export class Example {
  protected readonly answerQuestions = answerQuestions
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.log(`Clicked ${e.action}`)
  }
  protected onSource(e: any) {
    this.log(`Source ${e.id}`)
  }
}
