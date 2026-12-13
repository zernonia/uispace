// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OnboardingChecklist } from '@registry/angular/onboarding-checklist'
import { useLog } from '../../components/angular/log'
import { onboarding, onboardingNearly } from '../items'

@Component({
  selector: 'demo-onboarding-checklist--nearly',
  imports: [OnboardingChecklist],
  template: `
    <us-onboarding-checklist [tasks]="onboardingNearly" [heading]="'Set up your workspace'" (complete)="onComplete($event)"></us-onboarding-checklist>
  `,
})
export class Example {
  protected readonly onboarding = onboarding
  protected readonly onboardingNearly = onboardingNearly
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`Completed ${e.id}`)
  }
}
