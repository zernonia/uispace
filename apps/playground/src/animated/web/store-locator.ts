// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineStoreLocator, type StoreLocatorElement } from '@registry/web/store-locator'
import { log } from '../../components/web/log'
import { coffeeStores } from '../items'

export function mount(root: HTMLElement) {
  defineStoreLocator()

  const el = document.createElement('us-store-locator') as StoreLocatorElement
  const apply = () => {
    el.heading = 'Find a café'
    el.subheading = 'Seven roasters across the city: search, or pick one on the map.'
    el.stores = coffeeStores
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Store: ${e.id}`)
  })
  root.append(el)
}
