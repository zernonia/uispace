// Generated from registry/emoji-picker/emoji-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// The scrolling emoji grid, in sections: arrow keys move, Enter or a click picks. Its children (an Empty) sit inside it.
// Content: children of <us-emoji-picker-grid>
// Goes inside <us-emoji-picker-root>, which it shares the controller with.
import { Component, inject } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { EmojiPickerRoot } from './emoji-picker-root'

@Component({
  selector: 'us-emoji-picker-grid',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <div data-slot="emoji-picker-grid" role="group" aria-label="Emoji">
      @for (s of state().sections; track s.id) {
        <section data-slot="emoji-picker-section" [attr.data-section]="s.id">
          <h4>{{ s.label }}</h4>
          <div data-slot="emoji-picker-items">
            @for (x of s.items; track x.id) {
              <button type="button" data-slot="emoji-picker-emoji" [attr.aria-label]="x.n" [attr.tabindex]="x.on ? 0 : -1" [attr.data-active]="x.on ? '' : undefined" [attr.data-picked]="x.picked ? '' : undefined" (pointerenter)="controller.hover(x.id)" (focus)="controller.hover(x.id)" (click)="controller.pick(x.id)">{{ x.e }}</button>
            }
          </div>
        </section>
      }
      <ng-content>

      </ng-content>
    </div>
  `,
})
export class EmojiPickerGrid {

  protected readonly controller = inject(EmojiPickerRoot).controller
  protected readonly state = inject(EmojiPickerRoot).state
}
