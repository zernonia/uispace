// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PasswordStrength } from '@registry/angular/password-strength'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-password-strength--long',
  imports: [PasswordStrength],
  template: `
    <uv-password-strength [minLength]="12" [label]="'New password'" (score)="onScore($event)"></uv-password-strength>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onScore(e: any) {
    this.log(e.strong ? 'Strong password' : `Score ${e.score} of 4`)
  }
}
