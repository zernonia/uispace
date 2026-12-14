// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that puts the text back, shown while editing.
// Content: children of <us-editable-cancel>
// Goes inside <us-editable-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EditableRoot } from './editable-root'

@Component({
  selector: 'us-editable-cancel',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().editing) {
      <button type="button" data-slot="editable-cancel" (click)="controller.cancel()">
        <ng-content>
          Cancel
        </ng-content>
      </button>
    }
  `,
})
export class EditableCancel {

  protected readonly controller = inject(EditableRoot).controller
  protected readonly state = inject(EditableRoot).state
}
