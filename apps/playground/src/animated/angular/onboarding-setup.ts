// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OnboardingSetup } from '@registry/angular/onboarding-setup'
import { useLog } from '../../components/angular/log'
import { onboarding } from '../items'

@Component({
  selector: 'demo-onboarding-setup',
  imports: [OnboardingSetup],
  template: `
    <us-onboarding-setup [heading]="'Welcome aboard'" [subheading]="'A few steps and you are set.'" [tasks]="onboarding" (complete)="onComplete($event)"></us-onboarding-setup>
  `,
})
export class Example {
  protected readonly onboarding = onboarding
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`${e.done} of ${e.total}`)
  }
}
