// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The model picker, when `models` are given.

// Goes inside <us-prompt-input-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { PromptInputRoot } from './prompt-input-root'

@Component({
  selector: 'us-prompt-input-model-select',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().models.length > 0) {
      <select data-slot="prompt-input-model" aria-label="Model">
        @for (m of state().models; track m.id) {
          <option [attr.value]="m.id">{{ m.label }}</option>
        }
      </select>
    }
  `,
})
export class PromptInputModelSelect {

  protected readonly state = inject(PromptInputRoot).state
}
