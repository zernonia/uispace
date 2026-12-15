// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Send, or Stop while `loading`.

// Goes inside <us-prompt-input-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { PromptInputRoot } from './prompt-input-root'

@Component({
  selector: 'us-prompt-input-submit',
  host: { style: 'display: contents' },
  template: `
    <button type="submit" data-slot="prompt-input-send" [attr.aria-label]="state().loading ? 'Stop' : 'Send'" [disabled]="!state().loading &amp;&amp; !state().canSend"></button>
  `,
})
export class PromptInputSubmit {

  protected readonly state = inject(PromptInputRoot).state
}
