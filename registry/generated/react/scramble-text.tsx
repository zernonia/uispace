'use client'
// Generated from registry/scramble-text/scramble-text.spec.mjs: edit the spec, then run `pnpm generate`.
// Letters churn through random glyphs and settle into the text, on show, on change and on hover.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createScrambleText } from '@uispace/core/scramble-text'

export interface ScrambleTextProps {
  text: string

  /** Added to the root element's classes. */
  className?: string
}

export function ScrambleText(props: ScrambleTextProps) {
  const [controller] = useState(() => createScrambleText({ text: props.text }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'scramble-text', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="scramble-text" data-us="" ref={root} className={props.className}>
      <span data-slot="sr-only">{state.text}</span>
      {state.chars.map((char) => (
        <span key={char.key} data-slot="scramble-text-char" aria-hidden="true" data-settled={char.settled ? '' : undefined}>{char.char}</span>
      ))}
    </span>
  )
}
