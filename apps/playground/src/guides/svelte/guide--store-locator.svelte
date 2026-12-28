<script lang="ts">
  import StoreLocator from '@registry/svelte/store-locator.svelte'
  import { nearest, stores, whereAmI } from '../shared/stores'

  let list = $state.raw(stores)
  let note = $state('')

  async function sortByDistance() {
    try {
      list = nearest(stores, await whereAmI())
      note = 'Nearest first.'
    } catch {
      note = 'Your location is off. Search by street instead.'
    }
  }
</script>

<div class="find-us">
  <p>
    <button type="button" data-slot="button" onclick={sortByDistance}>Nearest to me</button>
    <span role="status">{note}</span>
  </p>
  <StoreLocator stores={list} />
</div>
