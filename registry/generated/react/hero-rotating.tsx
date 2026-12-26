'use client'
// Generated from registry/hero-rotating/hero-rotating.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline ends in a word that keeps changing, each word rolling up and out as the next rolls in.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createHeroRotating } from '@uispace/core/blocks/hero-rotating'

export interface HeroRotatingProps {
  title: string
  words: string[]
  subtitle?: string
  primary?: string
  secondary?: string
  interval?: number
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroRotating(props: HeroRotatingProps) {
  const [controller] = useState(() => createHeroRotating({ title: props.title, words: props.words, subtitle: props.subtitle, primary: props.primary, secondary: props.secondary, interval: props.interval }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setTitle(props.title), [controller, props.title])
  useEffect(() => controller.setWords(props.words), [controller, props.words])
  useEffect(() => controller.setSubtitle(props.subtitle), [controller, props.subtitle])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => controller.setInterval(props.interval), [controller, props.interval])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-rotating', controller: controller, agent: {'actions':{'act':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-rotating" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <div data-slot="hero-rotating-layout">
        <h1>
          <span aria-hidden="true">
            {state.title}
            {' '}
            <span data-slot="hero-rotating-words">
              {state.words.map((w) => (
                <span key={w.id} data-slot="hero-rotating-word" data-active={w.active ? '' : undefined} data-leaving={w.leaving ? '' : undefined}>{w.text}</span>
              ))}
            </span>
          </span>
          <span data-slot="sr-only">{state.title + ' ' + state.current}</span>
        </h1>
        <p>{state.subtitle}</p>
        <div data-slot="hero-rotating-actions">
          <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.act('primary')}>{state.primary}</button>
          {state.secondary ? (
            <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.act('secondary')}>{state.secondary}</button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
