// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The search field: typing filters every category; Down moves into the grid, Enter picks the first match.

// Goes inside <us-emoji-picker-root>, which it shares the controller with.
import { Component, inject, input } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EmojiPickerRoot } from './emoji-picker-root'

@Component({
  selector: 'us-emoji-picker-search',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <input type="search" data-slot="emoji-picker-search" autocomplete="off" [attr.placeholder]="state().placeholder" [attr.aria-label]="state().placeholder" />
  `,
})
export class EmojiPickerSearch {

  protected readonly state = inject(EmojiPickerRoot).state
}
