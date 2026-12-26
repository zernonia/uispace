// Generated from registry/hero-typewriter/hero-typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline types its last word, with a scrambled badge and logos scrolling underneath.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createHeroTypewriter } from '@uispace/core/blocks/hero-typewriter'
import { ScrambleText } from './scramble-text'
import { Typewriter } from './typewriter'
import { Marquee } from './marquee'

export interface HeroTypewriterProps {
  heading?: string
  subheading?: string
  lead: string
  words: string[]
  badge?: string
  logos?: string[]
  primary?: string
  secondary?: string
  onAction?: (event: { action: 'primary' | 'secondary' }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroTypewriter(props: HeroTypewriterProps) {
  const controller = createHeroTypewriter({
    heading: props.heading,
    subheading: props.subheading,
    lead: props.lead,
    words: props.words,
    badge: props.badge,
    logos: props.logos,
    primary: props.primary,
    secondary: props.secondary,
    onAction: (event) => props.onAction?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.lead, (value) => controller.setLead(value))
  createEffect(() => props.words, (value) => controller.setWords(value))
  createEffect(() => props.badge, (value) => controller.setBadge(value))
  createEffect(() => props.logos, (value) => controller.setLogos(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  createEffect(() => props.secondary, (value) => controller.setSecondary(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-typewriter', controller: controller, agent: {'actions':{'action':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-typewriter" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <p data-slot="hero-typewriter-badge"><ScrambleText text={state().badge} /></p>
      <h1>{state().lead}{' '}<Typewriter words={state().words} /></h1>
      <Show when={state().subheading}>
        <p data-slot="hero-typewriter-sub">{state().subheading}</p>
      </Show>
      <div data-slot="block-actions">
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.action('primary')}>{state().primary}</button>
        <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.action('secondary')}>{state().secondary}</button>
      </div>
      <Show when={state().logos.length}>
        <Marquee items={state().logos} />
      </Show>
    </section>
  )
}
