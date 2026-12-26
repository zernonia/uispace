// Generated from registry/settings-appearance/settings-appearance.spec.mjs: edit the spec, then run `pnpm generate`.
// Appearance settings: light or dark, an accent from the blossom picker, and a preview that takes both.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function SettingsAppearance(props: SettingsAppearanceProps) {
  const controller = createSettingsAppearance({
    heading: props.heading,
    subheading: props.subheading,
    dark: props.dark,
    selected: props.selected,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.dark, (value) => controller.setDark(value))
  createEffect(() => props.selected, (value) => controller.setSelected(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'settings-appearance', controller: controller, agent: {'actions':{'mode':'Use dark (true) or light (false).','accent':'Set the accent colour: pass a hex like #3b82f6.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="settings-appearance" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="settings-appearance-grid">
        <article data-slot="block-panel" data-panel="theme">
          <header data-slot="block-panel-head"><h3>Theme</h3></header>
          <div data-slot="settings-appearance-mode">
            <ThemeToggle dark={state().dark} onChange={($event) => controller.mode($event.dark)} />
            <p><b>{state().mode}</b><small>{state().modeText}</small></p>
          </div>
          <div data-slot="settings-appearance-preview" data-dark={state().dark ? '' : undefined} style={{ '--accent': state().accent }}>
            <header><i></i><b>Weekly report</b><span>Share</span></header>
            <div aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
            <p>Sign-ups are up 12% on last week.</p>
          </div>
        </article>
        <article data-slot="block-panel" data-panel="accent">
          <header data-slot="block-panel-head"><h3>Accent</h3></header>
          <BlossomPicker selected={state().selected} onChange={($event) => controller.accent($event.hex)} />
        </article>
      </div>
    </section>
  )
}
