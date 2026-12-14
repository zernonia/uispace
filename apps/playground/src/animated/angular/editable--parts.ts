// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { EditableParts } from '@registry/angular/editable-parts'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-editable--parts',
  imports: [EditableParts],
  template: `
    <div class="demo-scene scene-field">
      <small class="scene-eyebrow">Project name</small>
      <us-editable-root [value]="'Untitled project'" (valueChange)="onValueChange($event)">
        <us-editable-preview></us-editable-preview>
        <us-editable-input></us-editable-input>
        <us-editable-edit></us-editable-edit>
        <us-editable-submit>Save</us-editable-submit>
        <us-editable-cancel></us-editable-cancel>
      </us-editable-root>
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
