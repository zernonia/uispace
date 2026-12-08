<script lang="ts">
  // Generated from registry/banner-announcement/banner-announcement.spec.mjs: edit the spec, then run `pnpm generate`.
  // An announcement bar for the top of a page: a tag with a sheen, a line and a link; closing it folds the bar away.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBannerAnnouncement } from '@uiverse/core/blocks/banner-announcement'

  let { tag, text, link, persistent, onaction, ondismiss }: {
    tag?: string
    text: string
    link?: string
    persistent?: boolean
    onaction?: (event: { link: string }) => void
    ondismiss?: (event: { text: string }) => void
  } = $props()

  const controller = createBannerAnnouncement({
    tag: untrack(() => tag),
    text: untrack(() => text),
    link: untrack(() => link),
    persistent: untrack(() => persistent),
    onAction: (event) => onaction?.(event),
    onDismiss: (event) => ondismiss?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTag(tag))
  $effect(() => controller.setText(text))
  $effect(() => controller.setLink(link))
  $effect(() => controller.setPersistent(persistent))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="banner-announcement" data-block aria-label="Announcement" bind:this={root} data-closing={state.closing ? '' : undefined} data-closed={state.closed ? '' : undefined}>
  {#if !state.closed}
    <div data-slot="banner-announcement-fold">
      <div data-slot="banner-announcement-bar">
        {#if state.tag}
          <span data-slot="banner-announcement-tag">{state.tag}</span>
        {/if}
        <p>{state.text}</p>
        {#if state.link}
          <button type="button" data-slot="banner-announcement-link" onclick={() => controller.act()}>{state.link}<span aria-hidden="true"> →</span></button>
        {/if}
        {#if !state.persistent}
          <button type="button" data-slot="banner-announcement-close" aria-label="Dismiss announcement" onclick={() => controller.dismiss()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>
          </button>
        {/if}
      </div>
    </div>
  {/if}
  {#if state.closed}
    <p data-slot="banner-announcement-gone" role="status">
      Announcement dismissed. 
      <button type="button" onclick={() => controller.show()}>Show it again</button>
    </p>
  {/if}
</section>
