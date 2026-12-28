import { defineStoreLocator, type StoreLocatorElement } from '@registry/web/store-locator'
import { nearest, stores, whereAmI } from '../shared/stores'

export function mount(root: HTMLElement) {
  defineStoreLocator()
  root.innerHTML = `
    <div class="find-us">
      <p>
        <button type="button" data-slot="button">Nearest to me</button>
        <span role="status"></span>
      </p>
      <us-store-locator></us-store-locator>
    </div>
  `
  const locator = root.querySelector<StoreLocatorElement>('us-store-locator')!
  locator.stores = stores

  const note = root.querySelector('[role="status"]')!
  root.querySelector('button')!.addEventListener('click', async () => {
    try {
      locator.stores = nearest(stores, await whereAmI())
      note.textContent = 'Nearest first.'
    } catch {
      note.textContent = 'Your location is off. Search by street instead.'
    }
  })
}
