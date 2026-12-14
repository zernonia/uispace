// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The attached files, as chips with a remove button; hidden while there are none.

// Goes inside <us-prompt-input-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { PromptInputRoot } from './prompt-input-root'

@Component({
  selector: 'us-prompt-input-attachments',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().files.length > 0) {
      <ul data-slot="prompt-input-files">
        @for (file of state().files; track file.id) {
          <li data-slot="prompt-input-chip">
            <span>{{ file.name }}</span>
            <button type="button" [attr.aria-label]="'Remove ' + file.name" (click)="controller.detach(file.id)"></button>
          </li>
        }
      </ul>
    }
  `,
})
export class PromptInputAttachments {

  protected readonly controller = inject(PromptInputRoot).controller
  protected readonly state = inject(PromptInputRoot).state
}
