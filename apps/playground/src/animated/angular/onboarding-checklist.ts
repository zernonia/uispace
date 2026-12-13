// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OnboardingChecklist } from '@registry/angular/onboarding-checklist'
import { useLog } from '../../components/angular/log'
import { onboarding } from '../items'

@Component({
  selector: 'demo-onboarding-checklist',
  imports: [OnboardingChecklist],
  template: `
    <us-onboarding-checklist [tasks]="onboarding" [heading]="'Set up your workspace'" (complete)="onComplete($event)"></us-onboarding-checklist>
  `,
})
export class Example {
  protected readonly onboarding = onboarding
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`Completed ${e.id}`)
  }
}
