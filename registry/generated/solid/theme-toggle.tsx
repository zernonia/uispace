// Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// A sun that turns into a moon: rays tuck in and a bite slides across.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createThemeToggle } from '@uispace/core/theme-toggle'

export interface ThemeToggleProps {
  dark?: boolean
  onChange?: (event: { dark: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ThemeToggle(props: ThemeToggleProps) {
  const controller = createThemeToggle({
    dark: props.dark,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['button']

  createEffect(() => props.dark, (value) => controller.setDark(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'theme-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <button type="button" data-slot="theme-toggle" data-us="" ref={root} aria-label={state().label} aria-pressed={state().dark ? 'true' : 'false'} class={props.class} onClick={() => controller.toggle()}>
      <span data-slot="theme-toggle-icon" aria-hidden="true"></span>
    </button>
  )
}
