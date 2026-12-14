// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts editing, shown while not editing. Its children are its label.
// Content: children of <us-editable-edit>
// Goes inside <us-editable-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EditableRoot } from './editable-root'

@Component({
  selector: 'us-editable-edit',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (!state().editing) {
      <button type="button" data-slot="editable-edit" (click)="controller.edit()">
        <ng-content>
          Edit
        </ng-content>
      </button>
    }
  `,
})
export class EditableEdit {

  protected readonly controller = inject(EditableRoot).controller
  protected readonly state = inject(EditableRoot).state
}
