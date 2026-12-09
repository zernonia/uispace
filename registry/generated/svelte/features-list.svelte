<script lang="ts">
  // Generated from registry/features-list/features-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // A heading beside a numbered list of features; the row under the pointer or focus opens to its detail while the rest close.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFeaturesList, type ListFeature } from '@uiverse/core/blocks/features-list'

  let { heading, subheading, eyebrow, items, button, onaction }: {
    heading: string
    subheading?: string
    eyebrow?: string
    items: ListFeature[]
    button?: string
    onaction?: (event: Record<string, never>) => void
  } = $props()

  const controller = createFeaturesList({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    eyebrow: untrack(() => eyebrow),
    items: untrack(() => items),
    button: untrack(() => button),
    onAction: (event) => onaction?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setEyebrow(eyebrow))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setButton(button))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="features-list" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="features-list-copy">
    {#if state.eyebrow}
      <p data-slot="block-eyebrow">{state.eyebrow}</p>
    {/if}
    <h2>{state.heading}</h2>
    <p>{state.subheading}</p>
    {#if state.button}
      <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.action()}>{state.button}</button>
    {/if}
  </div>
  <ul data-slot="features-list-items">
    {#each state.items as it (it.id)}
      <li data-slot="features-list-item" data-open={it.on ? '' : undefined} onpointerenter={() => controller.open(it.id)} style:--i={it.i}>
        <button type="button" aria-expanded={it.on ? 'true' : 'false'} onfocus={() => controller.open(it.id)} onclick={() => controller.open(it.id)}>
          <span>{it.n}</span>
          <b>{it.title}</b>
          {#if it.tag}
            <em>{it.tag}</em>
          {/if}
        </button>
        <div data-slot="features-list-detail"><p>{it.text}</p></div>
      </li>
    {/each}
  </ul>
</section>
