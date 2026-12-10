<script lang="ts">
  // Generated from registry/announcement/announcement.spec.mjs: edit the spec, then run `pnpm generate`.
  // A pill that links to news ("New · Page templates are here →"), with a light running across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAnnouncement } from '@uiverse/core/announcement'

  let { href, tag, children }: {
    href?: string
    tag?: Snippet
    children?: Snippet
  } = $props()

  const controller = createAnnouncement({
    href: untrack(() => href),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHref(href))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<a data-slot="announcement" bind:this={root} href={state.href ?? '#'}>
  <span data-slot="announcement-tag">{@render tag?.()}</span>
  <span data-slot="announcement-title">{@render children?.()}</span>
  <span data-slot="announcement-arrow" aria-hidden="true">→</span>
</a>
