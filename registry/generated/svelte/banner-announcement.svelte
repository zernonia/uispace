<script lang="ts">
  // Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
  // An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.
  import { onMount, untrack } from 'svelte'
  import { createBannerAnnouncement } from '@uispace/core/blocks/banner-announcement'

  let { tag, text, link, persistent, onaction, ondismiss, class: className }: {
    tag?: string
    text: string
    link?: string
    persistent?: boolean
    onaction?: (event: { link: string }) => void
    ondismiss?: (event: { text: string }) => void
    class?: string
  } = $props()

  const controller = createBannerAnnouncement({
    tag: untrack(() => tag),
    text: untrack(() => text),
    link: untrack(() => link),
    persistent: untrack(() => persistent),
    onAction: (event) => onaction?.(event),
    onDismiss: (event) => ondismiss?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTag(tag))
  $effect(() => controller.setText(text))
  $effect(() => controller.setLink(link))
  $effect(() => controller.setPersistent(persistent))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'banner-announcement', controller: controller, agent: {'actions':{'act':'Follow the banner’s link.','dismiss':'Close the banner.','show':'Bring a closed banner back.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="banner-announcement" data-block="" aria-label="Announcement" data-us="" bind:this={root} data-closing={view.closing ? '' : undefined} data-closed={view.closed ? '' : undefined} class={className}>
  {#if !view.closed}
    <div data-slot="banner-announcement-fold">
      <div data-slot="banner-announcement-bar">
        {#if view.tag}
          <span data-slot="banner-announcement-tag">{view.tag}</span>
        {/if}
        <p>{view.text}</p>
        {#if view.link}
          <button type="button" data-slot="banner-announcement-link" onclick={() => controller.act()}>{view.link}<span aria-hidden="true"> →</span></button>
        {/if}
        {#if !view.persistent}
          <button type="button" data-slot="banner-announcement-close" aria-label="Dismiss announcement" onclick={() => controller.dismiss()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
          </button>
        {/if}
      </div>
    </div>
  {/if}
  {#if view.closed}
    <p data-slot="banner-announcement-gone" role="status">
      Announcement dismissed. 
      <button type="button" onclick={() => controller.show()}>Show it again</button>
    </p>
  {/if}
</section>
