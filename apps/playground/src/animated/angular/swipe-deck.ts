import { Component } from '@angular/core'
import { SwipeDeck } from '@registry/angular/swipe-deck'
import { useLog } from '../../components/angular/log'
import { trips, describe } from '../items'

@Component({
  imports: [SwipeDeck],
  template: `
    <uv-swipe-deck [items]="trips" (swipe)="log(describe($event))" (undo)="log('Brought back ' + $event.item.title)">
      <ng-template #empty>All caught up. Undo brings one back.</ng-template>
    </uv-swipe-deck>
  `,
})
export class Example {
  protected readonly trips = trips
  protected readonly describe = describe
  protected readonly log = useLog()
}
