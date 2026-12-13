// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CaseStudy } from '@registry/angular/case-study'
import { useLog } from '../../components/angular/log'
import { caseMetrics } from '../items'

@Component({
  selector: 'demo-case-study',
  imports: [CaseStudy],
  template: `
    <us-case-study [company]="'Northwind'" [quote]="'We rebuilt our onboarding with uispace in a sprint. The motion is what people mention first, and it shipped to our React app and our Vue admin from the same code.'" [author]="'Ada Lovelace'" [byline]="'Head of Product, Northwind'" [metrics]="caseMetrics" [hue]="160" (read)="onRead($event)"></us-case-study>
  `,
})
export class Example {
  protected readonly caseMetrics = caseMetrics
  protected readonly log = useLog()
  protected onRead(e: any) {
    this.log('Read the story')
  }
}
