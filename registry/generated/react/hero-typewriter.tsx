'use client'
// Generated from registry/hero-typewriter/hero-typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero whose headline types its last word, with a scrambled badge and logos scrolling underneath.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function HeroTypewriter(props: HeroTypewriterProps) {
  const [controller] = useState(() => createHeroTypewriter({ heading: props.heading, subheading: props.subheading, lead: props.lead, words: props.words, badge: props.badge, logos: props.logos, primary: props.primary, secondary: props.secondary }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAction: props.onAction })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setLead(props.lead), [controller, props.lead])
  useEffect(() => controller.setWords(props.words), [controller, props.words])
  useEffect(() => controller.setBadge(props.badge), [controller, props.badge])
  useEffect(() => controller.setLogos(props.logos), [controller, props.logos])
  useEffect(() => controller.setPrimary(props.primary), [controller, props.primary])
  useEffect(() => controller.setSecondary(props.secondary), [controller, props.secondary])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'hero-typewriter', controller: controller, agent: {'actions':{'action':'Follow a button: pass \'primary\' or \'secondary\'.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="hero-typewriter" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      <p data-slot="hero-typewriter-badge"><ScrambleText text={state.badge} /></p>
      <h1>{state.lead}{' '}<Typewriter words={state.words} /></h1>
      {state.subheading ? (
        <p data-slot="hero-typewriter-sub">{state.subheading}</p>
      ) : null}
      <div data-slot="block-actions">
        <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.action('primary')}>{state.primary}</button>
        <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.action('secondary')}>{state.secondary}</button>
      </div>
      {state.logos.length ? (
        <Marquee items={state.logos} />
      ) : null}
    </section>
  )
}
