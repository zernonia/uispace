// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsNotifications } from '@registry/angular/settings-notifications'
import { useLog } from '../../components/angular/log'
import { notifyEvents, notifyValue } from '../items'

@Component({
  selector: 'demo-settings-notifications',
  imports: [SettingsNotifications],
  template: `
    <uv-settings-notifications [events]="notifyEvents" [value]="notifyValue" (change)="onChange($event)"></uv-settings-notifications>
  `,
})
export class Example {
  protected readonly notifyEvents = notifyEvents
  protected readonly notifyValue = notifyValue
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${Object.values(e.value).flat().length} on${e.paused ? ", paused" : ""}`)
  }
}
