// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that saves, shown while editing.
// Content: children of <us-editable-submit>
// Goes inside <us-editable-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EditableRoot } from './editable-root'

@Component({
  selector: 'us-editable-submit',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().editing) {
      <button type="button" data-slot="editable-submit" (click)="controller.submit()">
        <ng-content>
          Save
        </ng-content>
      </button>
    }
  `,
})
export class EditableSubmit {

  protected readonly controller = inject(EditableRoot).controller
  protected readonly state = inject(EditableRoot).state
}
