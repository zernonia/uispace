// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsList } from '@registry/angular/settings-list'
import { useLog } from '../../components/angular/log'
import { settings } from '../items'

@Component({
  selector: 'demo-settings-list--one-group',
  imports: [SettingsList],
  template: `
    <uv-settings-list [groups]="settings.slice(0, 1)" (change)="onChange($event)"></uv-settings-list>
  `,
})
export class Example {
  protected readonly settings = settings
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.id} → ${e.value}`)
  }
}
