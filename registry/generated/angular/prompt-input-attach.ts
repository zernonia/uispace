// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that opens the file chooser.

// Goes inside <us-prompt-input-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { PromptInputRoot } from './prompt-input-root'

@Component({
  selector: 'us-prompt-input-attach',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" (click)="controller.browse()"></button>
  `,
})
export class PromptInputAttach {

  protected readonly controller = inject(PromptInputRoot).controller
}
