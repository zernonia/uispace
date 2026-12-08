// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PinList } from '@registry/angular/pin-list'
import { useLog } from '../../components/angular/log'
import { pinItems } from '../items'

@Component({
  selector: 'demo-pin-list',
  imports: [PinList],
  template: `
    <uv-pin-list [items]="pinItems" (pinChange)="onPinChange($event)"></uv-pin-list>
  `,
})
export class Example {
  protected readonly pinItems = pinItems
  protected readonly log = useLog()
  protected onPinChange(e: any) {
    this.log(`${e.pinned ? 'Pinned' : 'Unpinned'} ${e.item.title}`)
  }
}
