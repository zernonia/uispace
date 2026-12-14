// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The emoji under the pointer or focus, and its name.

// Goes inside <us-emoji-picker-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EmojiPickerRoot } from './emoji-picker-root'

@Component({
  selector: 'us-emoji-picker-preview',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <footer data-slot="emoji-picker-preview" aria-live="polite">
      <span data-slot="emoji-picker-preview-emoji" aria-hidden="true">{{ state().preview }}</span>
      <span data-slot="emoji-picker-preview-name">{{ state().previewName }}</span>
    </footer>
  `,
})
export class EmojiPickerPreview {

  protected readonly state = inject(EmojiPickerRoot).state
}
