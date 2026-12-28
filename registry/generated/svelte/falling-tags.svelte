<script lang="ts">
  // Generated from registry/falling-tags/falling-tags.spec.mjs: edit the spec, then run `pnpm generate`.
  // Tags that drop in, knock about and settle in a heap. Pick one up and throw it, or press it to choose. For interests, skills and anything too dull as a list.
  import { onMount, untrack } from 'svelte'
  import { createFallingTags, type FallingTag } from '@uispace/core/falling-tags'

  let { items, gravity, bounce, label, onselect, class: className }: {
    items: FallingTag[]
    gravity?: number
    bounce?: number
    label?: string
    onselect?: (event: { item: FallingTag }) => void
    class?: string
  } = $props()

  const controller = createFallingTags({
    items: untrack(() => items),
    gravity: untrack(() => gravity),
    bounce: untrack(() => bounce),
    label: untrack(() => label),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setGravity(gravity))
  $effect(() => controller.setBounce(bounce))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'falling-tags', controller: controller, agent: {'actions':{'pick':'Choose a tag: pass its id.','shake':'Throw them all in the air.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="falling-tags" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.items as x (x.id)}
    <button type="button" data-slot="falling-tags-tag" data-id={x.id} data-tinted={x.color ? '' : undefined} onclick={() => controller.pick(x.id)} style:--tint={x.color ?? ''}>
      {#if x.image}
        <img alt="" draggable="false" decoding="async" src={x.image ?? ''} />
      {/if}
      {#if x.icon}
        <i aria-hidden="true">{x.icon ?? ''}</i>
      {/if}
      <span>{x.label}</span>
    </button>
  {/each}
</div>
