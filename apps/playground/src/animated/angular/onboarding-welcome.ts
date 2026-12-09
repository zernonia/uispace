// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OnboardingWelcome } from '@registry/angular/onboarding-welcome'
import { useLog } from '../../components/angular/log'
import { onboardRoles, onboardInterests } from '../items'

@Component({
  selector: 'demo-onboarding-welcome',
  imports: [OnboardingWelcome],
  template: `
    <uv-onboarding-welcome [product]="'uiverse'" [roles]="onboardRoles" [interests]="onboardInterests" (finish)="onFinish($event)"></uv-onboarding-welcome>
  `,
})
export class Example {
  protected readonly onboardRoles = onboardRoles
  protected readonly onboardInterests = onboardInterests
  protected readonly log = useLog()
  protected onFinish(e: any) {
    this.log(`${e.role}: ${e.interests.join(", ")}`)
  }
}
