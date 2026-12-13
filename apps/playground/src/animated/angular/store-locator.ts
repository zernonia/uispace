// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { StoreLocator } from '@registry/angular/store-locator'
import { useLog } from '../../components/angular/log'
import { coffeeStores } from '../items'

@Component({
  selector: 'demo-store-locator',
  imports: [StoreLocator],
  template: `
    <us-store-locator [heading]="'Find a café'" [subheading]="'Seven roasters across the city: search, or pick one on the map.'" [stores]="coffeeStores" (select)="onSelect($event)"></us-store-locator>
  `,
})
export class Example {
  protected readonly coffeeStores = coffeeStores
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Store: ${e.id}`)
  }
}
