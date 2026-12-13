// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PinList } from '@registry/angular/pin-list'
import { useLog } from '../../components/angular/log'
import { pinItems, pinItemsUnpinned } from '../items'

@Component({
  selector: 'demo-pin-list--none',
  imports: [PinList],
  template: `
    <us-pin-list [items]="pinItemsUnpinned" (pinChange)="onPinChange($event)"></us-pin-list>
  `,
})
export class Example {
  protected readonly pinItems = pinItems
  protected readonly pinItemsUnpinned = pinItemsUnpinned
  protected readonly log = useLog()
  protected onPinChange(e: any) {
    this.log(`${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`)
  }
}
