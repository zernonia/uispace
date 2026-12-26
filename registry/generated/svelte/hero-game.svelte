<script lang="ts">
  // Generated from registry/hero-game/hero-game.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.
  import { onMount, untrack } from 'svelte'
  import { createHeroGame } from '@uispace/core/blocks/hero-game'

  let { heading, subheading, primary, secondary, note, goal, rounds, cheers, prompt, over, onaction, onwin, class: className }: {
    heading: string
    subheading?: string
    primary?: string
    secondary?: string
    note?: string
    goal?: number
    rounds: number[][]
    cheers?: string[]
    prompt?: string
    over?: string
    onaction?: (event: { action: 'primary' | 'secondary' }) => void
    onwin?: (event: { round: number; numbers: number[] }) => void
    class?: string
  } = $props()

  const controller = createHeroGame({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    primary: untrack(() => primary),
    secondary: untrack(() => secondary),
    note: untrack(() => note),
    goal: untrack(() => goal),
    rounds: untrack(() => rounds),
    cheers: untrack(() => cheers),
    prompt: untrack(() => prompt),
    over: untrack(() => over),
    onAction: (event) => onaction?.(event),
    onWin: (event) => onwin?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setPrimary(primary))
  $effect(() => controller.setSecondary(secondary))
  $effect(() => controller.setNote(note))
  $effect(() => controller.setGoal(goal))
  $effect(() => controller.setRounds(rounds))
  $effect(() => controller.setCheers(cheers))
  $effect(() => controller.setPrompt(prompt))
  $effect(() => controller.setOver(over))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-game', controller: controller, agent: {'actions':{'tap':'Put a number in or take it out: pass its position, from 0.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="hero-game" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  <div data-slot="hero-game-layout">
    <div data-slot="hero-game-copy">
      <h1>{view.heading}</h1>
      {#if view.subheading}
        <p data-slot="hero-game-subheading">{view.subheading}</p>
      {/if}
      <div data-slot="hero-game-actions">
        <button type="button" data-slot="button" data-variant="solid" data-size="lg" onclick={() => controller.act('primary')}>{view.primary}</button>
        {#if view.secondary}
          <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onclick={() => controller.act('secondary')}>{view.secondary}</button>
        {/if}
      </div>
      {#if view.note}
        <p data-slot="hero-game-note">{view.note}</p>
      {/if}
    </div>
    <div data-slot="hero-game-board" data-won={view.won ? '' : undefined}>
      <header>
        <h2>{view.prompt}</h2>
        <p data-slot="hero-game-stars"><i aria-hidden="true">★</i>{view.starsLabel}</p>
      </header>
      <div data-slot="hero-game-frame" aria-hidden="true">
        {#each view.cells as c (c.id)}
          <span data-c={c.c} data-on={c.on ? '' : undefined}></span>
        {/each}
      </div>
      <div data-slot="hero-game-numbers" role="group" aria-label={view.prompt}>
        {#each view.numbers as n (n.id)}
          <button type="button" data-c={n.c} aria-pressed={n.on ? 'true' : 'false'} onclick={() => controller.tap(n.i)} style:--i={n.i}>{n.n}</button>
        {/each}
      </div>
      <p data-slot="hero-game-message" role="status">{view.message}</p>
    </div>
  </div>
</section>
