import { createSignal } from 'solid-js'
import { StoreLocator } from '@registry/solid/store-locator'
import { nearest, stores, whereAmI } from '../shared/stores'

export function FindUs() {
  const [list, setList] = createSignal(stores)
  const [note, setNote] = createSignal('')

  async function sortByDistance() {
    try {
      const here = await whereAmI()
      setList(nearest(stores, here))
      setNote('Nearest first.')
    } catch {
      setNote('Your location is off. Search by street instead.')
    }
  }

  return (
    <div class="find-us">
      <p>
        <button type="button" data-slot="button" onClick={sortByDistance}>Nearest to me</button>
        <span role="status">{note()}</span>
      </p>
      <StoreLocator stores={list()} />
    </div>
  )
}
