'use client'
// Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
// Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createSettingsAppearance } from '@uispace/core/blocks/settings-appearance'
import { ThemeToggle } from './theme-toggle'
import { BlossomPicker } from './blossom-picker'

export interface SettingsAppearanceProps {
  heading?: string
  subheading?: string
  dark?: boolean
  selected?: number
  onChange?: (event: { dark: boolean; accent: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function SettingsAppearance(props: SettingsAppearanceProps) {
  const [controller] = useState(() => createSettingsAppearance({ heading: props.heading, subheading: props.subheading, dark: props.dark, selected: props.selected }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setDark(props.dark), [controller, props.dark])
  useEffect(() => controller.setSelected(props.selected), [controller, props.selected])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'settings-appearance', controller: controller, agent: {'actions':{'mode':'Use dark (true) or light (false).','accent':'Set the accent colour: pass a hex like #3b82f6.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="settings-appearance" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="settings-appearance-grid">
        <article data-slot="block-panel" data-panel="theme">
          <header data-slot="block-panel-head"><h3>Theme</h3></header>
          <div data-slot="settings-appearance-mode">
            <ThemeToggle dark={state.dark} onChange={($event) => controller.mode($event.dark)} />
            <p><b>{state.mode}</b><small>{state.modeText}</small></p>
          </div>
          <div data-slot="settings-appearance-preview" data-dark={state.dark ? '' : undefined} style={{ '--accent': state.accent } as CSSProperties}>
            <header><i></i><b>Weekly report</b><span>Share</span></header>
            <div aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
            <p>Sign-ups are up 12% on last week.</p>
          </div>
        </article>
        <article data-slot="block-panel" data-panel="accent">
          <header data-slot="block-panel-head"><h3>Accent</h3></header>
          <BlossomPicker selected={state.selected} onChange={($event) => controller.accent($event.hex)} />
        </article>
      </div>
    </section>
  )
}
