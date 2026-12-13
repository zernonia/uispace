/** @jsxImportSource react */
import { useState } from 'react'
import { createToastStore } from '@uispace/core/toaster'
import { Toaster } from '@registry/react/toaster'
import { nextToast } from '../items'

export function Example() {
  const [store] = useState(createToastStore)
  return (
    <div className="toast-demo">
      <div data-slot="controls">
        <button type="button" onClick={() => store.toast(nextToast())}>Show a toast</button>
      </div>
      <Toaster store={store} />
    </div>
  )
}
