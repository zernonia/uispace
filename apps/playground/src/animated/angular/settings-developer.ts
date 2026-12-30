// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SettingsDeveloper } from '@registry/angular/settings-developer'
import { useLog } from '../../components/angular/log'
import { usage, keyFromServer } from '../items'

@Component({
  selector: 'demo-settings-developer',
  imports: [SettingsDeveloper],
  template: `
    <us-settings-developer [heading]="'Developers'" [subheading]="'Keys, limits and a request to start from.'" [apiKey]="key()" [usage]="usage" (rotate)="onRotate($event)"></us-settings-developer>
  `,
})
export class Example {
  protected readonly usage = usage
  protected readonly keyFromServer = keyFromServer
  protected readonly key = signal('uv_live_8f2c1a9e4b7d3f60')
  protected readonly log = useLog()
  protected onRotate(e: any) {
    this.key.set(keyFromServer(e.previous))
    this.log('Rotated the key')
  }
}
