// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Shown when a search finds nothing; its children replace the default message.
// Content: children of <us-emoji-picker-empty>
// Goes inside <us-emoji-picker-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EmojiPickerRoot } from './emoji-picker-root'

@Component({
  selector: 'us-emoji-picker-empty',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    @if (state().none) {
      <p data-slot="emoji-picker-empty">
        <ng-content>
          No emoji for “
          {{ state().q }}
          ”.
        </ng-content>
      </p>
    }
  `,
})
export class EmojiPickerEmpty {

  protected readonly state = inject(EmojiPickerRoot).state
}
