<script lang="ts">
  import { createToastStore } from '@uispace/core/toaster'
  import Toaster from '@registry/svelte/toaster.svelte'
  import { nextToast } from '../items'

  const store = createToastStore()
</script>

<div class="toast-demo">
  <div data-slot="controls"><button type="button" onclick={() => store.toast(nextToast())}>Show a toast</button></div>
  <Toaster {store} />
</div>
