<script lang="ts">
  // Generated from registry/avatar-stack/avatar-stack.spec.mjs: edit the spec, then run `pnpm generate`.
  // Overlapping avatars that fan out on hover, with a count for the rest.
  import { onMount, untrack } from 'svelte'
  import { createAvatarStack, type Avatar } from '@uispace/core/avatar-stack'

  let { items, max, class: className }: {
    items: Avatar[]
    max?: number
    class?: string
  } = $props()

  const controller = createAvatarStack({
    items: untrack(() => items),
    max: untrack(() => max),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setMax(max))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'avatar-stack', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="avatar-stack" data-us="" bind:this={root} class={className}>
  {#each view.shown as person (person.id)}
    <span data-slot="avatar-stack-item" role="img" title={person.name} aria-label={person.name} style:--avatar-color={person.color}>
      {#if person.src}
        <img data-slot="avatar-stack-image" alt="" draggable="false" decoding="async" src={person.src} />
      {/if}
      {person.initials}
    </span>
  {/each}
  {#if view.more > 0}
    <span data-slot="avatar-stack-more">{view.moreLabel}</span>
  {/if}
</div>
