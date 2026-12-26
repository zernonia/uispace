<script lang="ts">
  // Generated from registry/dynamic-island/dynamic-island.spec.mjs: edit the spec, then run `pnpm generate`.
  // A pill at the top of the screen that grows to hold what is happening, a call, a timer or a song, and springs back when it is over.
  import { onMount, untrack } from 'svelte'
  import { createDynamicIsland, type IslandActivity } from '@uispace/core/dynamic-island'

  let { activity, expanded, label, onexpandedchange, onaction, class: className }: {
    activity?: IslandActivity | null
    expanded?: boolean
    label?: string
    onexpandedchange?: (event: { expanded: boolean }) => void
    onaction?: (event: { id: string; activity: string }) => void
    class?: string
  } = $props()

  const controller = createDynamicIsland({
    activity: untrack(() => activity),
    expanded: untrack(() => expanded),
    label: untrack(() => label),
    onExpandedChange: (event) => onexpandedchange?.(event),
    onAction: (event) => onaction?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setActivity(activity))
  $effect(() => controller.setExpanded(expanded))
  $effect(() => controller.setLabel(label))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dynamic-island', controller: controller, agent: {'actions':{'toggle':'Open it, or fold it back to a pill.','act':'Press one of its buttons: pass the button id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="dynamic-island" role="region" data-us="" bind:this={root} aria-label={view.label} class={className}>
  <div data-slot="dynamic-island-shell" data-open={view.open ? '' : undefined} data-kind={view.kind}>
    {#each view.faces as f (f.id)}
      <div data-slot="dynamic-island-face" data-face={view.open ? 'full' : view.has ? 'small' : 'rest'}>
        {#if view.has}
          <button type="button" data-slot="dynamic-island-toggle" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggle()}>
            {#if view.image}
              <img alt="" decoding="async" src={view.image} />
            {:else}
              <i data-slot="dynamic-island-icon" aria-hidden="true"></i>
            {/if}
            <span data-slot="dynamic-island-words">
              <b>{view.title}</b>
              {#if view.text}
                <small>{view.text}</small>
              {/if}
            </span>
            {#if view.value}
              <span data-slot="dynamic-island-value">{view.value}</span>
            {/if}
            {#if view.kind === 'music'}
              <span data-slot="dynamic-island-beat" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            {/if}
          </button>
        {/if}
        {#if view.open}
          <div data-slot="dynamic-island-more">
            {#if view.hasBar}
              <span data-slot="dynamic-island-bar" aria-hidden="true" style:--part={view.part}><i></i></span>
            {/if}
            <div data-slot="dynamic-island-actions">
              {#each view.actions as a (a.id)}
                <button type="button" data-tone={a.tone} onclick={() => controller.act(a.id)}>{a.label}</button>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    {/each}
  </div>
</div>
