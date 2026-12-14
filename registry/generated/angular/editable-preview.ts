// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The text, shown until it is edited; a click edits it. Its children replace the text.
// Content: children of <us-editable-preview>
// Goes inside <us-editable-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EditableRoot } from './editable-root'

@Component({
  selector: 'us-editable-preview',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (!state().editing) {
      <button type="button" data-slot="editable-preview" [attr.data-placeholder]="state().value ? undefined : ''" (click)="controller.edit()">
        <ng-content>
          {{ state().value || state().placeholder }}
        </ng-content>
        <span data-slot="editable-icon" aria-hidden="true"></span>
      </button>
    }
  `,
})
export class EditablePreview {

  protected readonly controller = inject(EditableRoot).controller
  protected readonly state = inject(EditableRoot).state
}
