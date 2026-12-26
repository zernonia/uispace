<script lang="ts">
  // Generated from registry/inline-citation/inline-citation.spec.mjs: edit the spec, then run `pnpm generate`.
  // Numbered sources inside the sentence. Point at one and a card shows the page and the exact line it came from; move to the next and the card follows.
  import { onMount, untrack } from 'svelte'
  import { createInlineCitation, type Citation } from '@uispace/core/inline-citation'

  let { text, sources, label, onopen, class: className }: {
    text: string
    sources: Citation[]
    label?: string
    onopen?: (event: { index: number }) => void
    class?: string
  } = $props()

  const controller = createInlineCitation({
    text: untrack(() => text),
    sources: untrack(() => sources),
    label: untrack(() => label),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setText(text))
  $effect(() => controller.setSources(sources))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'inline-citation', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="inline-citation" role="group" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <p data-slot="inline-citation-text">
    {#each view.parts as x (x.id)}
      <span>
        {#if x.cite}
          <a data-slot="inline-citation-mark" target="_blank" rel="noopener" href={x.href} data-id={x.id} data-n={x.n} data-on={view.at === x.id ? '' : undefined} aria-label={x.label} aria-describedby={view.at === x.id ? 'inline-citation-source' : undefined}>{x.text}</a>
        {:else}
          {x.text}
        {/if}
      </span>
    {/each}
  </p>
  {#if view.open}
    <div data-slot="inline-citation-card" id="inline-citation-source" popover="manual" data-up={view.up ? '' : undefined} style:--x={view.x} style:--y={view.y}>
      <span data-slot="inline-citation-site">
        <i aria-hidden="true">{view.source.n}</i>
        {view.source.site}
        {#if view.source.date}
          <time>{view.source.date}</time>
        {/if}
      </span>
      <a data-slot="inline-citation-title" target="_blank" rel="noopener" tabindex="-1" href={view.source.url}>{view.source.title}</a>
      {#if view.source.quote}
        <blockquote>{view.source.quote}</blockquote>
      {/if}
    </div>
  {/if}
</div>
