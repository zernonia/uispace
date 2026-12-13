// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsProfile } from '@registry/angular/settings-profile'
import { useLog } from '../../components/angular/log'
import { profile } from '../items'

@Component({
  selector: 'demo-settings-profile',
  imports: [SettingsProfile],
  template: `
    <us-settings-profile [profile]="profile" (save)="onSave($event)"></us-settings-profile>
  `,
})
export class Example {
  protected readonly profile = profile
  protected readonly log = useLog()
  protected onSave(e: any) {
    this.log(`Saved ${e.name}`)
  }
}
