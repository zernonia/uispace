// Generated from registry/hero-search/hero-search.spec.mjs: edit the spec, then run `pnpm generate`.
// A search-first hero whose placeholder types out example searches until you focus it, with popular searches below that fill it in.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createHeroSearch } from '@uispace/core/blocks/hero-search'

export interface HeroSearchProps {
  heading: string
  subheading?: string
  examples?: string[]
  popular?: string[]
  button?: string
  onSearch?: (event: { query: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroSearch(props: HeroSearchProps) {
  const controller = createHeroSearch({
    heading: props.heading,
    subheading: props.subheading,
    examples: props.examples,
    popular: props.popular,
    button: props.button,
    onSearch: (event) => props.onSearch?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.examples, (value) => controller.setExamples(value))
  createEffect(() => props.popular, (value) => controller.setPopular(value))
  createEffect(() => props.button, (value) => controller.setButton(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-search', controller: controller, agent: {'actions':{'pick':'Search for something: pass the query.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-search" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <h1>{state().heading}</h1>
      <p data-slot="hero-search-sub">{state().subheading}</p>
      <form data-slot="hero-search-form" role="search">
        <span data-slot="hero-search-icon" aria-hidden="true"></span>
        <input type="search" name="q" aria-label="Search" autocomplete="off" placeholder={state().hint} />
        <button type="submit" data-slot="button" data-variant="solid">{state().button}</button>
      </form>
      <div data-slot="hero-search-popular">
        <span>Popular:</span>
        <For each={state().popular} keyed={(p: any) => p.id}>
          {(p$: () => any) => (
            <button type="button" onClick={() => controller.pick(p$().q)} style={{ '--i': p$().i }}>{p$().q}</button>
          )}
        </For>
      </div>
      <p data-slot="hero-search-result" aria-live="polite">
        <Show when={state().searched}>
          <span>Searching for “{state().searched}”…</span>
        </Show>
      </p>
    </section>
  )
}
