// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A row for the buttons under the message. Its children are the row.
// Content: children of <us-prompt-input-toolbar>
// Goes inside <us-prompt-input-root>, which it shares the controller with.
import { Component } from '@angular/core'
import { PromptInputRoot } from './prompt-input-root'

@Component({
  selector: 'us-prompt-input-toolbar',
  host: { style: 'display: contents' },
  template: `
    <div data-slot="prompt-input-bar">
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class PromptInputToolbar {
}
