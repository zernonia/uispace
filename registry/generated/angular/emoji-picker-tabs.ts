// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The category tabs: one jumps to its category, and the marker follows your scroll.

// Goes inside <us-emoji-picker-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EmojiPickerRoot } from './emoji-picker-root'

@Component({
  selector: 'us-emoji-picker-tabs',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <nav data-slot="emoji-picker-tabs" aria-label="Categories">
      @for (t of state().tabs; track t.id) {
        <button type="button" data-slot="emoji-picker-tab" [attr.aria-label]="t.label" [attr.title]="t.label" [attr.aria-current]="t.on ? 'true' : undefined" (click)="controller.go(t.id)">{{ t.icon }}</button>
      }
      <span data-slot="emoji-picker-marker" aria-hidden="true"></span>
    </nav>
  `,
})
export class EmojiPickerTabs {

  protected readonly controller = inject(EmojiPickerRoot).controller
  protected readonly state = inject(EmojiPickerRoot).state
}
