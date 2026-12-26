'use client'
// Generated from registry/theme-toggle/theme-toggle.spec.mjs: edit the spec, then run `pnpm generate`.
// A sun that turns into a moon: rays tuck in and a bite slides across.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createThemeToggle } from '@uispace/core/theme-toggle'

export interface ThemeToggleProps {
  dark?: boolean
  onChange?: (event: { dark: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ThemeToggle(props: ThemeToggleProps) {
  const [controller] = useState(() => createThemeToggle({ dark: props.dark }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['button']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setDark(props.dark), [controller, props.dark])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'theme-toggle', controller: controller, agent: {'actions':{'toggle':'Switch between light and dark.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <button type="button" data-slot="theme-toggle" data-us="" ref={root} aria-label={state.label} aria-pressed={state.dark ? 'true' : 'false'} className={props.className} onClick={() => controller.toggle()}>
      <span data-slot="theme-toggle-icon" aria-hidden="true"></span>
    </button>
  )
}
