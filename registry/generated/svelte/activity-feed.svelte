<script lang="ts">
  // Generated from registry/activity-feed/activity-feed.spec.mjs: edit the spec, then run `pnpm generate`.
  // An activity feed: it loads, then shows who did what with reactions; Load more fetches the next page.
  import { onMount, untrack } from 'svelte'
  import { createActivityFeed, type FeedItem } from '@uispace/core/blocks/activity-feed'
  import RelativeTime from './relative-time.svelte'
  import ReactionBar from './reaction-bar.svelte'
  import Loader from './loader.svelte'

  let { heading, subheading, items, pageSize, delay, onmore, class: className }: {
    heading?: string
    subheading?: string
    items: FeedItem[]
    pageSize?: number
    delay?: number
    onmore?: (event: { shown: number }) => void
    class?: string
  } = $props()

  const controller = createActivityFeed({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    items: untrack(() => items),
    pageSize: untrack(() => pageSize),
    delay: untrack(() => delay),
    onMore: (event) => onmore?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setItems(items))
  $effect(() => controller.setPageSize(pageSize))
  $effect(() => controller.setDelay(delay))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'activity-feed', controller: controller, agent: {'actions':{'more':'Load the next page of activity.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="activity-feed" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="activity-feed-card" aria-busy={view.loading ? 'true' : 'false'}>
    <ul>
      {#each view.list as x (x.id)}
        <li>
          <span data-slot="social-post-avatar" aria-hidden="true">
            {#if x.avatar}
              <img alt="" decoding="async" src={x.avatar} />
            {/if}
            {x.initials}
          </span>
          <div>
            <p><b>{x.who}</b> {x.action} <b>{x.target}</b></p>
            <small><RelativeTime date={x.at} /></small>
            <ReactionBar reactions={x.reactions} />
          </div>
        </li>
      {/each}
    </ul>
    {#if view.loading}
      <div data-slot="activity-feed-loading"><Loader label="Loading activity" size="sm" /></div>
    {/if}
    {#if view.more}
      <button type="button" data-slot="button" data-variant="outline" disabled={view.loading} onclick={() => controller.more()}>{view.moreLabel}</button>
    {/if}
    {#if view.end}
      <p data-slot="block-note">That’s everything.</p>
    {/if}
  </div>
</section>
