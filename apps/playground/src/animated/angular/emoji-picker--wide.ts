// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { EmojiPicker } from '@registry/angular/emoji-picker'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-emoji-picker--wide',
  imports: [EmojiPicker],
  template: `
    <us-emoji-picker [columns]="10" [placeholder]="'Find a reaction…'" (pick)="onPick($event)"></us-emoji-picker>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onPick(e: any) {
    this.log(`Picked ${e.emoji} ${e.name}`)
  }
}
