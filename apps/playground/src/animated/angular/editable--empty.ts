// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Editable } from '@registry/angular/editable'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-editable--empty',
  imports: [Editable],
  template: `
    <div class="demo-scene scene-field">
      <img class="scene-wide" alt="" src="https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75" /><small class="scene-eyebrow">Album name</small>
      <us-editable [value]="''" [placeholder]="'Name this album'" (valueChange)="onValueChange($event)"></us-editable>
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
