'use client'
// Generated from registry/hero-game/hero-game.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a game in it: tap numbers until they make ten, fill the ten-frame and earn a star.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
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
  className?: string
}

export function HeroGame(props: HeroGameProps) {
  const [controller] = useState(() => createHeroGame({ heading: props.heading, subheading: props.subheading, primary: props.primary, secondary: props.secondary, note: props.note, goal: props.goal, rounds: props.rounds, cheers: props.cheers, prompt: props.prompt, over: props.over }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction, onWin: props.onWin })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setNote(props.note), [controller, props.note])
  useEffect(() => controller.setGoal(props.goal), [controller, props.goal])
  useEffect(() => controller.setRounds(props.rounds), [controller, props.rounds])
  useEffect(() => controller.setCheers(props.cheers), [controller, props.cheers])
  useEffect(() => controller.setPrompt(props.prompt), [controller, props.prompt])
  useEffect(() => controller.setOver(props.over), [controller, props.over])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-game', controller: controller, agent: {'actions':{'tap':'Put a number in or take it out: pass its position, from 0.','act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-game" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-game-layout">
        <div data-slot="hero-game-copy">
          <h1>{state.heading}</h1>
          {state.subheading ? (
            <p data-slot="hero-game-subheading">{state.subheading}</p>
          ) : null}
          <div data-slot="hero-game-actions">
            <button type="button" data-slot="button" data-variant="solid" data-size="lg" onClick={() => controller.act('primary')}>{state.primary}</button>
            {state.secondary ? (
              <button type="button" data-slot="button" data-variant="ghost" data-size="lg" onClick={() => controller.act('secondary')}>{state.secondary}</button>
            ) : null}
          </div>
          {state.note ? (
            <p data-slot="hero-game-note">{state.note}</p>
          ) : null}
        </div>
        <div data-slot="hero-game-board" data-won={state.won ? '' : undefined}>
          <header>
            <h2>{state.prompt}</h2>
            <p data-slot="hero-game-stars"><i aria-hidden="true">★</i>{state.starsLabel}</p>
          </header>
          <div data-slot="hero-game-frame" aria-hidden="true">
            {state.cells.map((c) => (
              <span key={c.id} data-c={c.c} data-on={c.on ? '' : undefined}></span>
            ))}
          </div>
          <div data-slot="hero-game-numbers" role="group" aria-label={state.prompt}>
            {state.numbers.map((n) => (
              <button key={n.id} type="button" data-c={n.c} aria-pressed={n.on ? 'true' : 'false'} onClick={() => controller.tap(n.i)} style={{ '--i': n.i } as CSSProperties}>{n.n}</button>
            ))}
          </div>
          <p data-slot="hero-game-message" role="status">{state.message}</p>
        </div>
      </div>
    </section>
  )
}
