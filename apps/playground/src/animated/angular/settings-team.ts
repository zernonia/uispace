// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsTeam } from '@registry/angular/settings-team'
import { useLog } from '../../components/angular/log'
import { members } from '../items'

@Component({
  selector: 'demo-settings-team',
  imports: [SettingsTeam],
  template: `
    <us-settings-team [heading]="'Team'" [subheading]="'Invite people and choose what they can do.'" [members]="members" [seats]="6" [domain]="'tally.studio'" (invite)="onInvite($event)" (remove)="onRemove($event)"></us-settings-team>
  `,
})
export class Example {
  protected readonly members = members
  protected readonly log = useLog()
  protected onInvite(e: any) {
    this.log(`Invited ${e.emails.length}`)
  }
  protected onRemove(e: any) {
    this.log(`Removed ${e.id}`)
  }
}
