// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { DynamicIsland } from '@registry/angular/dynamic-island'
import { useLog } from '../../components/angular/log'
import { islandCall, islandTimer, islandSong } from '../items'

@Component({
  selector: 'demo-dynamic-island',
  imports: [DynamicIsland],
  template: `
    <div class="demo-scene scene-island">
      <div data-slot="stack">
        <us-dynamic-island [activity]="now()" (action)="onAction($event)" (expandedChange)="onExpandedChange($event)"></us-dynamic-island>
        <div data-slot="controls"><button type="button" (click)="now.set(islandCall)">Call</button><button type="button" (click)="now.set(islandTimer)">Timer</button><button type="button" (click)="now.set(islandSong)">Song</button><button type="button" (click)="now.set(null)">Clear</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly islandCall = islandCall
  protected readonly islandTimer = islandTimer
  protected readonly islandSong = islandSong
  protected readonly now = signal(islandSong)
  protected readonly log = useLog()
  protected onAction(e: any) {
    this.now.set(null)
    this.log(`${e.activity}: ${e.id}`)
  }
  protected onExpandedChange(e: any) {
    this.log(`${e.expanded ? "Opened" : "Folded"}`)
  }
}
