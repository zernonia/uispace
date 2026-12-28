/** @jsxImportSource react */
import { useState } from 'react'
import { StoreLocator } from '@registry/react/store-locator'
import { nearest, stores, whereAmI } from '../shared/stores'

export function FindUs() {
  const [list, setList] = useState(stores)
  const [note, setNote] = useState('')

  async function sortByDistance() {
    try {
      setList(nearest(stores, await whereAmI()))
      setNote('Nearest first.')
    } catch {
      setNote('Your location is off. Search by street instead.')
    }
  }

  return (
    <div className="find-us">
      <p>
        <button type="button" data-slot="button" onClick={sortByDistance}>Nearest to me</button>
        <span role="status">{note}</span>
      </p>
      <StoreLocator stores={list} />
    </div>
  )
}
