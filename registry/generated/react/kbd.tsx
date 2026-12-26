'use client'
// Generated from registry/kbd/kbd.spec.mjs: edit the spec, then run `pnpm generate`.
// A keyboard shortcut as keycaps ("mod+k" shows ⌘ K on a Mac); the keys press down when it is typed.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createKbd } from '@uispace/core/kbd'

export interface KbdProps {
  keys: string[] | string

  /** Added to the root element's classes. */
  className?: string
}

export function Kbd(props: KbdProps) {
  const [controller] = useState(() => createKbd({ keys: props.keys }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setKeys(props.keys), [controller, props.keys])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'kbd', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="kbd-group" data-us="" ref={root} data-pressed={state.pressed ? '' : undefined} className={props.className}>
      {state.keys.map((key) => (
        <kbd key={key.id} data-slot="kbd">{key.label}</kbd>
      ))}
    </span>
  )
}
