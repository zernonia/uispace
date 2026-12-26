<script lang="ts">
  // Generated from registry/podcast-player/podcast-player.spec.mjs: edit the spec, then run `pnpm generate`.
  // A podcast player: the episode playing with its art and player, and the episodes to pick from.
  import { onMount, untrack } from 'svelte'
  import { createPodcastPlayer, type PlayerEpisode } from '@uispace/core/blocks/podcast-player'
  import AudioPlayer from './audio-player.svelte'

  let { heading, subheading, show, src, episodes, current, onpick, class: className }: {
    heading?: string
    subheading?: string
    show: string
    src: string
    episodes: PlayerEpisode[]
    current?: string
    onpick?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createPodcastPlayer({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    show: untrack(() => show),
    src: untrack(() => src),
    episodes: untrack(() => episodes),
    current: untrack(() => current),
    onPick: (event) => onpick?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setShow(show))
  $effect(() => controller.setSrc(src))
  $effect(() => controller.setEpisodes(episodes))
  $effect(() => controller.setCurrent(current))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'podcast-player', controller: controller, agent: {'actions':{'pick':'Play another episode: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="podcast-player" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="podcast-player-grid" data-playing={view.playing ? '' : undefined}>
    <div data-slot="podcast-player-now">
      <div data-slot="podcast-player-art" aria-hidden="true">
        {#if view.image}
          <img alt="" decoding="async" src={view.image} />
        {/if}
        <i></i>
        <i></i>
        <i></i>
      </div>
      <p>
        <small>{view.show} · {view.number}</small>
        <b>{view.title}</b>
      </p>
      <AudioPlayer src={view.src} track={view.track} onplaychange={($event) => controller.playing($event.playing)} />
    </div>
    <ol data-slot="podcast-player-list">
      {#each view.list as e (e.id)}
        <li>
          <button type="button" aria-current={e.on ? 'true' : undefined} onclick={() => controller.pick(e.id)}>
            <span aria-hidden="true">{e.number}</span>
            <span data-slot="sr-only">{e.label}</span>
            <span aria-hidden="true"><b>{e.title}</b><small>{e.meta}</small></span>
          </button>
        </li>
      {/each}
    </ol>
  </div>
</section>
