<script lang="ts">
  // Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
  // A pill that links to news ("New · Page templates are here →"), with a light running across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAnnouncement } from '@uispace/core/announcement'

  let { href, tag, children, class: className }: {
    href?: string
    tag?: Snippet
    children?: Snippet
    class?: string
  } = $props()

  const controller = createAnnouncement({
    href: untrack(() => href),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHref(href))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'announcement', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<a data-slot="announcement" data-us="" bind:this={root} href={view.href ?? '#'} class={className}>
  <span data-slot="announcement-tag">{@render tag?.()}</span>
  <span data-slot="announcement-title">{@render children?.()}</span>
  <span data-slot="announcement-arrow" aria-hidden="true">→</span>
</a>
