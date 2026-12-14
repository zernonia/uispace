// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { EmojiPickerParts } from '@registry/angular/emoji-picker-parts'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-emoji-picker--parts',
  imports: [EmojiPickerParts],
  template: `
    <us-emoji-picker-root (pick)="onPick($event)">
      <us-emoji-picker-search></us-emoji-picker-search>
      <us-emoji-picker-grid>
        <us-emoji-picker-empty>Nothing matches. Try “cat” or “heart”.</us-emoji-picker-empty>
      </us-emoji-picker-grid>
      <us-emoji-picker-tabs></us-emoji-picker-tabs>
    </us-emoji-picker-root>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.log(`Picked ${e.emoji} ${e.name}`)
  }
}
