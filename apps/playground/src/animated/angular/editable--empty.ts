// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Editable } from '@registry/angular/editable'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-editable--empty',
  imports: [Editable],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Project name</small>
      <us-editable [value]="''" [placeholder]="'Name this board'" (valueChange)="onValueChange($event)"></us-editable>
      <p class="scene-hint">Click to rename · Enter saves · Esc cancels</p>
    </div>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Renamed to “${e.value}”`)
  }
}
