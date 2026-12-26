'use client'
// Generated from registry/hero-search/hero-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createHeroSearch } from '@uispace/core/blocks/hero-search'

export interface HeroSearchProps {
  heading: string
  subheading?: string
  examples?: string[]
  popular?: string[]
  button?: string
  onSearch?: (event: { query: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function HeroSearch(props: HeroSearchProps) {
  const [controller] = useState(() => createHeroSearch({ heading: props.heading, subheading: props.subheading, examples: props.examples, popular: props.popular, button: props.button }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSearch: props.onSearch })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setExamples(props.examples), [controller, props.examples])
  useEffect(() => controller.setPopular(props.popular), [controller, props.popular])
  useEffect(() => controller.setButton(props.button), [controller, props.button])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-search', controller: controller, agent: {'actions':{'pick':'Search for something: pass the query.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-search" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <h1>{state.heading}</h1>
      <p data-slot="hero-search-sub">{state.subheading}</p>
      <form data-slot="hero-search-form" role="search">
        <span data-slot="hero-search-icon" aria-hidden="true"></span>
        <input type="search" name="q" aria-label="Search" autoComplete="off" placeholder={state.hint} />
        <button type="submit" data-slot="button" data-variant="solid">{state.button}</button>
      </form>
      <div data-slot="hero-search-popular">
        <span>Popular:</span>
        {state.popular.map((p) => (
          <button key={p.id} type="button" onClick={() => controller.pick(p.q)} style={{ '--i': p.i } as CSSProperties}>{p.q}</button>
        ))}
      </div>
      <p data-slot="hero-search-result" aria-live="polite">
        {state.searched ? (
          <span>Searching for “{state.searched}”…</span>
        ) : null}
      </p>
    </section>
  )
}
