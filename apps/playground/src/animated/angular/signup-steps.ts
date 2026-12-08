// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SignupSteps } from '@registry/angular/signup-steps'
import { useLog } from '../../components/angular/log'
import { signupRoles, signupPlans } from '../items'

@Component({
  selector: 'demo-signup-steps',
  imports: [SignupSteps],
  template: `
    <uv-signup-steps [title]="'Create your account'" [roles]="signupRoles" [plans]="signupPlans" (complete)="onComplete($event)"></uv-signup-steps>
  `,
})
export class Example {
  protected readonly signupRoles = signupRoles
  protected readonly signupPlans = signupPlans
  protected readonly log = useLog()
  protected onComplete(e: any) {
    this.log(`Welcome ${e.name}, ${e.role}, ${e.plan}`)
  }
}
