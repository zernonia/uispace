// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { VirtualList } from '@registry/angular/virtual-list'
import { harbourLog, deckChat, oneMore } from '../items'

@Component({
  selector: 'demo-virtual-list--chat',
  imports: [VirtualList],
  template: `
    <div data-slot="stack">
      <us-virtual-list [items]="said()" [label]="'Deck radio'" [follow]="true"></us-virtual-list>
      <div data-slot="controls"><button type="button" (click)="said.set(oneMore(said()))">New message</button></div>
    </div>
  `,
})
export class Example {
  protected readonly harbourLog = harbourLog
  protected readonly deckChat = deckChat
  protected readonly oneMore = oneMore
  protected readonly said = signal(deckChat)
}
