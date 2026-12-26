<script lang="ts">
  // Generated from registry/scroll-stack/scroll-stack.spec.mjs: edit the spec, then run `pnpm generate`.
  // Cards that pin and pile up as you scroll, each sinking back as the next lands on it. For features, chapters or case studies.
  import { onMount, untrack } from 'svelte'
  import { createScrollStack, type ScrollStackItem } from '@uispace/core/scroll-stack'

  let { items, depth, label, class: className }: {
    items: ScrollStackItem[]
    depth?: number
    label?: string
    class?: string
  } = $props()

  const controller = createScrollStack({
    items: untrack(() => items),
    depth: untrack(() => depth),
    label: untrack(() => label),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setDepth(depth))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'scroll-stack', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="scroll-stack" role="list" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.items as x (x.id)}
    <div data-slot="scroll-stack-item" role="listitem" style:--i={x.i}>
      <article data-slot="scroll-stack-card" style:--tint={x.color}>
        <div data-slot="scroll-stack-words">
          {#if x.eyebrow}
            <small>{x.eyebrow}</small>
          {/if}
          <h3>{x.title}</h3>
          {#if x.text}
            <p>{x.text}</p>
          {/if}
        </div>
        {#if x.image}
          <img alt="" draggable="false" decoding="async" src={x.image} />
        {/if}
      </article>
    </div>
  {/each}
</div>
