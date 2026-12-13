// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsDeveloper } from '@registry/angular/settings-developer'
import { useLog } from '../../components/angular/log'
import { usage } from '../items'

@Component({
  selector: 'demo-settings-developer',
  imports: [SettingsDeveloper],
  template: `
    <us-settings-developer [heading]="'Developers'" [subheading]="'Keys, limits and a request to start from.'" [apiKey]="'uv_live_8f2c1a9e4b7d3f60'" [usage]="usage" (rotate)="onRotate($event)"></us-settings-developer>
  `,
})
export class Example {
  protected readonly usage = usage
  protected readonly log = useLog()
  protected onRotate(e: any) {
    this.log('Rotated the key')
  }
}
