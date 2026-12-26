<script lang="ts">
  // Generated from registry/toaster/toaster.spec.mjs: edit the spec, then run `pnpm generate`.
  // Stacked toasts: older ones tuck behind the newest, hovering fans them out and pauses their timers, and each swipes away sideways. Call toast({ title }) from anywhere.
  import { onMount, untrack } from 'svelte'
  import { createToaster, type ToastStore } from '@uispace/core/toaster'

  let { store, class: className }: {
    store?: ToastStore
    class?: string
  } = $props()

  const controller = createToaster({
    store: untrack(() => store),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setStore(store))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'toaster', controller: controller, agent: {'actions':{'dismiss':'Dismiss a toast: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="toaster" aria-label="Notifications" aria-live="polite" data-us="" bind:this={root} data-expanded={view.expanded ? '' : undefined} class={className}>
  {#each view.toasts as item (item.id)}
    <div data-slot="toaster-toast" role="status" data-toast-id={item.id} data-leaving={item.leaving ? '' : undefined}>
      <div data-slot="toaster-toast-title">{item.title}</div>
      {#if item.description}
        <div data-slot="toaster-toast-description">{item.description}</div>
      {/if}
      <button type="button" data-slot="toaster-toast-close" aria-label="Dismiss" onclick={() => controller.dismiss(item.id)}>×</button>
    </div>
  {/each}
</section>
