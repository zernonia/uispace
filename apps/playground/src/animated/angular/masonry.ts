// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Masonry } from '@registry/angular/masonry'
import { tripWall, shuffled, wallOf } from '../items'

@Component({
  selector: 'demo-masonry',
  imports: [Masonry],
  template: `
    <div data-slot="stack">
      <us-masonry [items]="wall()" [columnWidth]="150" [maxColumns]="4" [gap]="14" [label]="'Ten days, saved'"></us-masonry>
      <div data-slot="controls"><button type="button" (click)="wall.set(shuffled(wall()))">Shuffle</button><button type="button" (click)="wall.set(wallOf('photos'))">Photos</button><button type="button" (click)="wall.set(wallOf('notes'))">Notes</button><button type="button" (click)="wall.set(tripWall)">Everything</button></div>
    </div>
  `,
})
export class Example {
  protected readonly tripWall = tripWall
  protected readonly shuffled = shuffled
  protected readonly wallOf = wallOf
  protected readonly wall = signal(tripWall)
}
