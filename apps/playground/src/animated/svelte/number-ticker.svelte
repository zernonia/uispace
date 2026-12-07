<script lang="ts">
  import NumberTicker from '@registry/svelte/number-ticker.svelte'
  import { money, nextValue } from '../items'

  let value = $state(1234.5)
</script>

<div data-slot="stack" class="ticker-demo">
  <NumberTicker {value} format={money} />
  <div data-slot="controls"><button type="button" onclick={() => (value = nextValue(value))}>Shuffle</button></div>
</div>
