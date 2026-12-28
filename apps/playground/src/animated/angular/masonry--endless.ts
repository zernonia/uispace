// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Masonry } from '@registry/angular/masonry'
import { useLog } from '../../components/angular/log'
import { tripWall, shuffled, wallOf, wallStart, wallMore } from '../items'

@Component({
  selector: 'demo-masonry--endless',
  imports: [Masonry],
  template: `
    <div class="demo-scene scene-scroll scene-wall" role="region" aria-label="Scroll here" tabindex="0">
      <us-masonry [items]="seen()" [columnWidth]="140" [gap]="10" [label]="'Photographs'" (endReached)="onEndReached($event)"></us-masonry>
    </div>
  `,
})
export class Example {
  protected readonly tripWall = tripWall
  protected readonly shuffled = shuffled
  protected readonly wallOf = wallOf
  protected readonly wallStart = wallStart
  protected readonly wallMore = wallMore
  protected readonly seen = signal(wallStart)
  protected readonly log = useLog()
  protected onEndReached(e: any) {
    this.seen.set(wallMore(this.seen()))
    this.log(`${e.count} photos, and more coming`)
  }
}
