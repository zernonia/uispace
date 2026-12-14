// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The field, while editing: Enter or leaving saves, Escape cancels.

// Goes inside <us-editable-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EditableRoot } from './editable-root'

@Component({
  selector: 'us-editable-input',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().editing) {
      <input data-slot="editable-input" [attr.aria-label]="state().placeholder" />
    }
  `,
})
export class EditableInput {

  protected readonly state = inject(EditableRoot).state
}
