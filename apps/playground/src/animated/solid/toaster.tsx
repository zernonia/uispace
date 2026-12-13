import { createToastStore } from '@uispace/core/toaster'
import { Toaster } from '@registry/solid/toaster'
import { nextToast } from '../items'

export function Example() {
  const store = createToastStore()
  return (
    <div class="toast-demo">
      <div data-slot="controls">
        <button type="button" onClick={() => store.toast(nextToast())}>Show a toast</button>
      </div>
      <Toaster store={store} />
    </div>
  )
}
