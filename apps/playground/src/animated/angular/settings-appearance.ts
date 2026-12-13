// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SettingsAppearance } from '@registry/angular/settings-appearance'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-settings-appearance',
  imports: [SettingsAppearance],
  template: `
    <us-settings-appearance [heading]="'Appearance'" [subheading]="'Pick a mode and an accent; the preview follows.'" (change)="onChange($event)"></us-settings-appearance>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`${e.dark ? "Dark" : "Light"}, ${e.accent}`)
  }
}
