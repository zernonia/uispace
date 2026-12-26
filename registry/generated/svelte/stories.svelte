<script lang="ts">
  // Generated from registry/stories/stories.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pictures that move on by themselves, with a bar for each: tap a side to step, hold to stop the clock, swipe down to put them away.
  import { onMount, untrack } from 'svelte'
  import { createStories, type Story } from '@uispace/core/stories'

  let { items, index, seconds, author, avatar, time, onchange, onclose, onend, class: className }: {
    items: Story[]
    index?: number
    seconds?: number
    author?: string
    avatar?: string
    time?: string
    onchange?: (event: { index: number; item: Story }) => void
    onclose?: (event: { swiped: boolean }) => void
    onend?: (event: object) => void
    class?: string
  } = $props()

  const controller = createStories({
    items: untrack(() => items),
    index: untrack(() => index),
    seconds: untrack(() => seconds),
    author: untrack(() => author),
    avatar: untrack(() => avatar),
    time: untrack(() => time),
    onChange: (event) => onchange?.(event),
    onClose: (event) => onclose?.(event),
    onEnd: (event) => onend?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  $effect(() => controller.setIndex(index))
  $effect(() => controller.setSeconds(seconds))
  $effect(() => controller.setAuthor(author))
  $effect(() => controller.setAvatar(avatar))
  $effect(() => controller.setTime(time))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'stories', controller: controller, agent: {'actions':{'go':'Show a story: pass its index.','pause':'Pause, or play on.','close':'Put the stories away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<section data-slot="stories" tabindex="0" role="group" aria-roledescription="carousel" aria-label="Stories" data-us="" bind:this={root} data-paused={view.paused ? '' : undefined} class={className}>
  <div data-slot="stories-stage">
    {#each view.items as x (x.id)}
      <figure data-slot="stories-item" data-on={x.on ? '' : undefined} aria-hidden={x.on ? undefined : 'true'}>
        {#if x.near}
          <img draggable="false" decoding="async" src={x.image} alt={x.alt} />
        {/if}
      </figure>
    {/each}
    <div data-slot="stories-bars" aria-hidden="true">
      {#each view.items as b (b.id)}
        <span data-state={b.on ? 'on' : b.seen ? 'seen' : 'next'}><i></i></span>
      {/each}
    </div>
    <header data-slot="stories-head">
      {#if view.avatar}
        <img alt="" width="32" height="32" decoding="async" src={view.avatar} />
      {/if}
      <span><b>{view.author}</b><small>{view.time}</small></span>
      <button type="button" data-slot="stories-pause" aria-label={view.paused ? 'Play' : 'Pause'} onclick={() => controller.pause()}></button>
      <button type="button" data-slot="stories-close" aria-label="Close" onclick={() => controller.close()}></button>
    </header>
    <div data-slot="stories-words" aria-live="polite">
      <span data-slot="sr-only">{view.label}</span>
      {#if view.title}
        <b>{view.title}</b>
      {/if}
      {#if view.text}
        <p>{view.text}</p>
      {/if}
    </div>
  </div>
</section>
