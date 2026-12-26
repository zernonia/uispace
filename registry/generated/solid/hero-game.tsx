// Generated from registry/hero-game/hero-game.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroGame } from '@uispace/core/blocks/hero-game'

export interface HeroGameProps {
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
  onAction?: (event: { action: 'primary' | 'secondary' }) => void
  onWin?: (event: { round: number; numbers: number[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroGame(props: HeroGameProps) {
  const controller = createHeroGame({
    heading: props.heading,
    subheading: props.subheading,
    primary: props.primary,
    secondary: props.secondary,
    note: props.note,
    goal: props.goal,
    rounds: props.rounds,
    cheers: props.cheers,
    prompt: props.prompt,
    over: props.over,
    onAction: (event) => props.onAction?.(event),
    onWin: (event) => props.onWin?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  createEffect(() => props.note, (value) => controller.setNote(value))
  createEffect(() => props.goal, (value) => controller.setGoal(value))
  createEffect(() => props.rounds, (value) => controller.setRounds(value))
  createEffect(() => props.cheers, (value) => controller.setCheers(value))
  createEffect(() => props.prompt, (value) => controller.setPrompt(value))
  createEffect(() => props.over, (value) => controller.setOver(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-game', controller: controller, agent: {'actions':{'tap':'Put a number in or take it out: pass its position, from 0.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-game" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-game-layout">
        <div data-slot="hero-game-copy">
          <h1>{state().heading}</h1>
          <Show when={state().subheading}>
            <p data-slot="hero-game-subheading">{state().subheading}</p>
          </Show>
          <div data-slot="hero-game-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state().primary}</button>
            <Show when={state().secondary}>
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state().secondary}</button>
            </Show>
          </div>
          <Show when={state().note}>
            <p data-slot="hero-game-note">{state().note}</p>
          </Show>
        </div>
        <div data-slot="hero-game-board" data-won={state().won ? '' : undefined}>
          <header>
            <h2>{state().prompt}</h2>
            <p data-slot="hero-game-stars"><i aria-hidden="true">★</i>{state().starsLabel}</p>
          </header>
          <div data-slot="hero-game-frame" aria-hidden="true">
            <For each={state().cells} keyed={(c: any) => c.id}>
              {(c$: () => any) => (
                <span data-c={c$().c} data-on={c$().on ? '' : undefined}></span>
              )}
            </For>
          </div>
          <div data-slot="hero-game-numbers" role="group" aria-label={state().prompt}>
            <For each={state().numbers} keyed={(n: any) => n.id}>
              {(n$: () => any) => (
                <button type="button" data-c={n$().c} aria-pressed={n$().on ? 'true' : 'false'} onClick={() => controller.tap(n$().i)} style={{ '--i': n$().i }}>{n$().n}</button>
              )}
            </For>
          </div>
          <p data-slot="hero-game-message" role="status">{state().message}</p>
        </div>
      </div>
    </section>
  )
}
