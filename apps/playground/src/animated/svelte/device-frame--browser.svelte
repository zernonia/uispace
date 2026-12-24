<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import DeviceFrame from '@registry/svelte/device-frame.svelte'

  let device = $state('browser')
</script>

<div data-slot="stack">
  <DeviceFrame device={device} url={'acme.app/dashboard'}><div class="device-demo"><small>9:41</small><strong>Good morning</strong><span>Kyoto is 14° and clear</span><i class="device-demo-photo"></i><b>Today</b><em>🍵 Tea house, 10:00</em><em>⛩️ Fushimi Inari, 13:30</em><em>🍜 Ramen with Maya</em></div></DeviceFrame>
  <div data-slot="controls"><button type="button" onclick={() => (device = 'iphone')}>iPhone</button><button type="button" onclick={() => (device = 'android')}>Android</button><button type="button" onclick={() => (device = 'browser')}>Browser</button></div>
</div>
