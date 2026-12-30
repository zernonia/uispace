// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsSecurity } from '@registry/angular/settings-security'
import { useLog } from '../../components/angular/log'
import { securityGroups, demoSecret } from '../items'

@Component({
  selector: 'demo-settings-security',
  imports: [SettingsSecurity],
  template: `
    <us-settings-security [heading]="'Security'" [subheading]="'Keep the account yours.'" [groups]="securityGroups" [issuer]="'uispace'" [account]="'ada@northwind.io'" [secret]="demoSecret" (save)="onSave($event)"></us-settings-security>
  `,
})
export class Example {
  protected readonly securityGroups = securityGroups
  protected readonly demoSecret = demoSecret
  protected readonly log = useLog()
  protected onSave(e: any) {
    this.log(`Saved (score ${e.score})`)
  }
}
