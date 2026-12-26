<script lang="ts">
  // Generated from registry/podcast-episodes/podcast-episodes.spec.mjs: edit the spec, then run `pnpm generate`.
  // A podcast’s episodes: the latest leads large, and playing one lights an equaliser on its cover while its progress bar runs.
  import { onMount, untrack } from 'svelte'
  import { createPodcastEpisodes, type Episode } from '@uispace/core/blocks/podcast-episodes'

  let { show, heading, episodes, onplay, class: className }: {
    show: string
    heading?: string
    episodes: Episode[]
    onplay?: (event: { id: string; playing: boolean }) => void
    class?: string
  } = $props()

  const controller = createPodcastEpisodes({
    show: untrack(() => show),
    heading: untrack(() => heading),
    episodes: untrack(() => episodes),
    onPlay: (event) => onplay?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setShow(show))
  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setEpisodes(episodes))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'podcast-episodes', controller: controller, agent: {'actions':{'toggle':'Play or pause an episode: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="podcast-episodes" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <header data-slot="podcast-episodes-head">
    <p data-slot="block-eyebrow">{view.show}</p>
    <h2>{view.heading}</h2>
  </header>
  {#each view.lead as e (e.id)}
    <article data-slot="podcast-episodes-lead" data-playing={e.on ? '' : undefined} style:--hue={e.hue}>
      <div data-slot="podcast-episodes-cover">
        {#if e.image}
          <img data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" src={e.image} />
        {/if}
        <b>{e.number}</b>
        <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      </div>
      <div data-slot="podcast-episodes-body">
        <small>{e.no} · {e.date}</small>
        <h3>{e.title}</h3>
        <p>{e.text}</p>
        <div data-slot="podcast-episodes-bar">
          <button type="button" data-slot="podcast-episodes-play" aria-pressed={e.on ? 'true' : 'false'} aria-label={e.label} onclick={() => controller.toggle(e.id)}><i aria-hidden="true"></i></button>
          <span data-slot="podcast-episodes-progress" style:--pct={e.pct}></span>
          <small>{e.time}</small>
        </div>
      </div>
    </article>
  {/each}
  <ol data-slot="podcast-episodes-list">
    {#each view.rest as e (e.id)}
      <li data-playing={e.on ? '' : undefined} style:--hue={e.hue} style:--i={e.i}>
        <div data-slot="podcast-episodes-thumb">
          {#if e.image}
            <img data-slot="podcast-episodes-image" alt="" draggable="false" decoding="async" src={e.image} />
          {/if}
          <b>{e.number}</b>
          <span data-slot="podcast-episodes-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </div>
        <div data-slot="podcast-episodes-row">
          <b>{e.title}</b>
          <small>{e.date} · {e.time}</small>
          <span data-slot="podcast-episodes-progress" style:--pct={e.pct}></span>
        </div>
        <button type="button" data-slot="podcast-episodes-play" aria-pressed={e.on ? 'true' : 'false'} aria-label={e.label} onclick={() => controller.toggle(e.id)}><i aria-hidden="true"></i></button>
      </li>
    {/each}
  </ol>
</section>
