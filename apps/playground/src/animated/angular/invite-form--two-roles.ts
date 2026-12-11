// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { InviteForm } from '@registry/angular/invite-form'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-invite-form--two-roles',
  imports: [InviteForm],
  template: `
    <uv-invite-form [domain]="'tally.studio'" [roles]="['member', 'viewer']" (invite)="onInvite($event)"></uv-invite-form>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onInvite(e: any) {
    this.log(`Invited ${e.emails.length} as ${e.role}`)
  }
}
