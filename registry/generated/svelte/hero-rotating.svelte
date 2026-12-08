<script lang="ts">
  // Generated from registry/hero-rotating/hero-rotating.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHeroRotating } from '@uiverse/core/blocks/hero-rotating'

  let { title, words, subtitle, primary, secondary, interval, onaction }: {
    title: string
    words: string[]
    subtitle?: string
    primary?: string
    secondary?: string
    interval?: number
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
  } = $props()

  const controller = createHeroRotating({
    title: untrack(() => title),
    words: untrack(() => words),
    subtitle: untrack(() => subtitle),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    interval: untrack(() => interval),
    onAction: (event) => onaction?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setTitle(title))
  $effect(() => controller.setWords(words))
  $effect(() => controller.setSubtitle(subtitle))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setInterval(interval))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-rotating" data-block bind:this={root} data-visible={state.visible ? '' : undefined}>
  <div data-slot="hero-rotating-layout">
    <h1>
      <span aria-hidden="true">
        {state.title}

        <span data-slot="hero-rotating-words">
          {#each state.words as w (w.id)}
            <span data-slot="hero-rotating-word" data-active={w.active ? '' : undefined} data-leaving={w.leaving ? '' : undefined}>{w.text}</span>
          {/each}
        </span>
      </span>
      <span data-slot="sr-only">{state.title + ' ' + state.current}</span>
    </h1>
    <p>{state.subtitle}</p>
    <div data-slot="hero-rotating-actions">
      <button type="button" data-slot="button" data-variant="solid" onclick={() => controller.act('primary')}>{state.primary}</button>
      {#if state.secondary}
        <button type="button" data-slot="button" data-variant="outline" onclick={() => controller.act('secondary')}>{state.secondary}</button>
      {/if}
    </div>
  </div>
</section>
