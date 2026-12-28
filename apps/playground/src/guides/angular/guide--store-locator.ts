import { Component, signal } from '@angular/core'
import { StoreLocator } from '@registry/angular/store-locator'
import { nearest, stores, whereAmI } from '../shared/stores'

@Component({
  selector: 'app-find-us',
  imports: [StoreLocator],
  template: `
    <div class="find-us">
      <p>
        <button type="button" data-slot="button" (click)="sortByDistance()">Nearest to me</button>
        <span role="status">{{ note() }}</span>
      </p>
      <us-store-locator [stores]="list()" />
    </div>
  `,
})
export class FindUs {
  readonly list = signal(stores)
  readonly note = signal('')

  async sortByDistance() {
    try {
      this.list.set(nearest(stores, await whereAmI()))
      this.note.set('Nearest first.')
    } catch {
      this.note.set('Your location is off. Search by street instead.')
    }
  }
}
