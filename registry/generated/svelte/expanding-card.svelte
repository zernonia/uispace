<script lang="ts">
  // Generated from registry/expanding-card/expanding-card.spec.mjs: edit the spec, then run `pnpm generate`.
  // Cards that grow into their whole story, picture and title along with them, and shrink back into place when you close them or pull them down.
  import { flushSync, onMount, untrack, type Snippet } from 'svelte'
  import { createExpandingCard, type ExpandingItem } from '@uispace/core/expanding-card'

  let { items, label, onopenchange, detail, class: className }: {
    items: ExpandingItem[]
    label?: string
    onopenchange?: (event: { item: ExpandingItem; open: boolean }) => void
    detail?: Snippet<[ExpandingItem]>
    class?: string
  } = $props()

  const controller = createExpandingCard({
    items: untrack(() => items),
    label: untrack(() => label),
    onOpenChange: (event) => onopenchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'expanding-card', controller: controller, agent: {'actions':{'open':'Open one card: pass its id.','close':'Close the open card.'}} })
    controller.mount(root, () => flushSync())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="expanding-card" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  {#each view.items as x (x.id)}
    <button type="button" data-slot="expanding-card-tile" aria-haspopup="dialog" data-id={x.id} onclick={() => controller.open(x.id)} style:--tint={x.color ?? ''}>
      <img alt="" draggable="false" decoding="async" src={x.image} />
      <span data-slot="expanding-card-words">
        {#if x.eyebrow}
          <small>{x.eyebrow ?? ''}</small>
        {/if}
        <b>{x.title}</b>
        {#if x.text}
          <span>{x.text ?? ''}</span>
        {/if}
      </span>
    </button>
  {/each}
  {#if view.isOpen && view.current}
    <div data-slot="expanding-card-overlay" role="dialog" aria-modal="true" aria-label={view.current?.title ?? ''}>
      <div data-slot="expanding-card-backdrop" aria-hidden="true" onclick={() => controller.close()}></div>
      <article data-slot="expanding-card-open">
        <div data-slot="expanding-card-hero" style:--tint={view.current?.color ?? ''}>
          <img draggable="false" src={view.current?.image ?? ''} alt={view.current?.alt ?? ''} />
          <span data-slot="expanding-card-words">
            {#if view.current!.eyebrow}
              <small>{view.current!.eyebrow ?? ''}</small>
            {/if}
            <b>{view.current!.title}</b>
            {#if view.current!.text}
              <span>{view.current!.text ?? ''}</span>
            {/if}
          </span>
        </div>
        <div data-slot="expanding-card-more">
          {#if detail}
            {@render detail(view.current!)}
          {:else}
            {#each (view.current?.body ?? []) as line (line)}
              <p>{line}</p>
            {/each}
          {/if}
        </div>
        <button type="button" data-slot="expanding-card-close" aria-label="Close" onclick={() => controller.close()}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg>
        </button>
      </article>
    </div>
  {/if}
</div>
