<script lang="ts">
  // Generated from registry/skeleton/skeleton.spec.mjs: edit the spec, then run `pnpm generate`.
  // A shimmering placeholder shaped like what is loading; the real content fades in when it arrives.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSkeleton } from '@uispace/core/skeleton'

  let { loading, lines, avatar, children, class: className }: {
    loading?: boolean
    lines?: number
    avatar?: boolean
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSkeleton({
    loading: untrack(() => loading),
    lines: untrack(() => lines),
    avatar: untrack(() => avatar),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setLoading(loading))
  $effect(() => controller.setLines(lines))
  $effect(() => controller.setAvatar(avatar))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'skeleton', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="skeleton-block" data-us="" bind:this={root} aria-busy={view.loading ? 'true' : 'false'} class={className}>
  {#if view.loading}
    <div data-slot="skeleton-placeholder" aria-hidden="true">
      {#if view.avatar}
        <span data-slot="skeleton" data-shape="circle"></span>
      {/if}
      <div data-slot="skeleton-lines">
        {#each view.bars as bar (bar.id)}
          <span data-slot="skeleton" style:--skeleton-width={bar.width}></span>
        {/each}
      </div>
    </div>
  {:else}
    <div data-slot="skeleton-content">{@render children?.()}</div>
  {/if}
</div>
