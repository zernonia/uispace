// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message: it grows as you write; Enter sends, Shift+Enter adds a line, pasted files attach.

// Goes inside <us-prompt-input-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { PromptInputRoot } from './prompt-input-root'

@Component({
  selector: 'us-prompt-input-textarea',
  host: { style: 'display: contents' },
  template: `
    <textarea data-slot="prompt-input-field" aria-label="Message" [attr.placeholder]="state().placeholder"></textarea>
  `,
})
export class PromptInputTextarea {

  protected readonly state = inject(PromptInputRoot).state
}
