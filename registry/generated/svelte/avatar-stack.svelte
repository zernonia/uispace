<script lang="ts">
  // Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
  // Overlapping avatars that fan out on hover, with a count for the rest.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAvatarStack, type Avatar } from '@uiverse/core/avatar-stack'

  let { items, max }: {
    items: Avatar[]
    max?: number
  } = $props()

  const controller = createAvatarStack({
    items: untrack(() => items),
    max: untrack(() => max),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setMax(max))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="avatar-stack" bind:this={root}>
  {#each state.shown as person (person.id)}
    <span data-slot="avatar-stack-item" role="img" title={person.name} aria-label={person.name} style:--avatar-color={person.color}>{person.initials}</span>
  {/each}
  {#if state.more > 0}
    <span data-slot="avatar-stack-more">{state.moreLabel}</span>
  {/if}
</div>
