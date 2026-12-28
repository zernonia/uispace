// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Masonry } from '@registry/angular/masonry'
import { tripWall, shuffled, wallOf, guestbook, bookOrder } from '../items'

@Component({
  selector: 'demo-masonry--own',
  imports: [Masonry],
  template: `
    <div data-slot="stack">
      <us-masonry [items]="guestbook" [columnWidth]="180" [maxColumns]="3" [gap]="12" [label]="'Guestbook'" [pack]="pack()"><ng-template #item let-item><blockquote class="wall-quote"><p>{{ item.text }}</p><cite>{{ item.meta }}</cite></blockquote></ng-template></us-masonry>
      <div data-slot="controls"><button type="button" (click)="pack.set(bookOrder(pack()))">Level or in order</button></div>
    </div>
  `,
})
export class Example {
  protected readonly tripWall = tripWall
  protected readonly shuffled = shuffled
  protected readonly wallOf = wallOf
  protected readonly guestbook = guestbook
  protected readonly bookOrder = bookOrder
  protected readonly pack = signal('level')
}
