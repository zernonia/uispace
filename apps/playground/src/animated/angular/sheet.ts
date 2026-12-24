import { Component, signal } from '@angular/core'
import { Sheet } from '@registry/angular/sheet'
import { useLog } from '../../components/angular/log'
import { SNAPS, tracks, snapName } from '../items'

@Component({
  imports: [Sheet],
  template: `
    <div class="sheet-demo">
      <div data-slot="controls">
        <button type="button" (click)="snap.set(1)">Open</button>
        <button type="button" (click)="snap.set(2)">Full</button>
      </div>
      <us-sheet [snaps]="snaps" [snap]="snap()" (snapChange)="snap.set($event.snap); log(snapName($event.snap))">
        <h3>Up next</h3>
        <ul class="sheet-rows">
          @for (t of tracks; track t.id) { <li><img [src]="t.image" alt="" /><b>{{ t.title }}</b><small>{{ t.artist }}</small></li> }
        </ul>
      </us-sheet>
    </div>
  `,
})
export class Example {
  protected readonly snaps = SNAPS
  protected readonly tracks = tracks
  protected readonly snapName = snapName
  protected readonly snap = signal(0)
  protected readonly log = useLog()
}
