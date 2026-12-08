<script lang="ts">
  // Generated from registry/device-frame/device-frame.spec.mjs: edit the spec, then run `pnpm generate`.
  // An iPhone, an Android phone or a browser window around whatever you put inside, for screenshots and live demos.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDeviceFrame, type Device } from '@uiverse/core/device-frame'

  let { device, url, children }: {
    device?: Device
    url?: string
    children?: Snippet
  } = $props()

  const controller = createDeviceFrame({
    device: untrack(() => device),
    url: untrack(() => url),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setDevice(device))
  $effect(() => controller.setUrl(url))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="device-frame" bind:this={root} data-device={state.device}>
  {#if state.device === 'browser'}
    <div data-slot="device-frame-bar">
      <span data-slot="device-frame-dots" aria-hidden="true"></span>
      <span data-slot="device-frame-url">{state.url}</span>
    </div>
  {:else}
    <span data-slot="device-frame-notch" aria-hidden="true"></span>
  {/if}
  <div data-slot="device-frame-screen">{@render children?.()}</div>
</div>
