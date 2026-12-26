<script lang="ts">
  // Generated from registry/orbit/orbit.spec.mjs: edit the spec, then run `pnpm generate`.
  // People, logos or tools circling a centre on their rings. They slow to a stop under the pointer, so any of them can be read and pressed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOrbit, type OrbitItem } from '@uispace/core/orbit'

  let { items, seconds, rings, label, onselect, children, class: className }: {
    items: OrbitItem[]
    seconds?: number
    rings?: number
    label?: string
    onselect?: (event: { item: OrbitItem }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createOrbit({
    items: untrack(() => items),
    seconds: untrack(() => seconds),
    rings: untrack(() => rings),
    label: untrack(() => label),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setSeconds(seconds))
  $effect(() => controller.setRings(rings))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orbit', controller: controller, agent: {'actions':{'pick':'Choose one: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="orbit" role="group" data-us="" bind:this={root} aria-label={view.label} data-reading={view.on ? '' : undefined} class={className}>
  {#each view.rings as g (g.id)}
    <span data-slot="orbit-ring" aria-hidden="true" style:--r={g.r}></span>
  {/each}
  <div data-slot="orbit-centre">{@render children?.()}</div>
  {#each view.items as x (x.id)}
    <button type="button" data-slot="orbit-item" data-id={x.id} data-on={x.on ? '' : undefined} aria-label={x.label} onclick={() => controller.pick(x.id)} style:--at={x.at} style:--r={x.r} style:--dir={x.dir} style:--i={x.i} style:--tint={x.color}>
      <span data-slot="orbit-face">
        {#if x.image}
          <img alt="" draggable="false" decoding="async" src={x.image} />
        {:else}
          <i aria-hidden="true">{x.icon}</i>
        {/if}
      </span>
      <span data-slot="orbit-card" aria-hidden="true">
        <b>{x.label}</b>
        {#if x.text}
          <small>{x.text}</small>
        {/if}
      </span>
    </button>
  {/each}
</div>
