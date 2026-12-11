// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsSecurity } from '@registry/angular/settings-security'
import { useLog } from '../../components/angular/log'
import { securityGroups } from '../items'

@Component({
  selector: 'demo-settings-security',
  imports: [SettingsSecurity],
  template: `
    <uv-settings-security [heading]="'Security'" [subheading]="'Keep the account yours.'" [groups]="securityGroups" (save)="onSave($event)"></uv-settings-security>
  `,
})
export class Example {
  protected readonly securityGroups = securityGroups
  protected readonly log = useLog()
  protected onSave(e: any) {
    this.log(`Saved (score ${e.score})`)
  }
}
