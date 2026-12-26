'use client'
// Generated from registry/text-reveal/text-reveal.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that rises into place word by word (or letter by letter) when it scrolls into view, and again when it changes.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createTextReveal } from '@uispace/core/text-reveal'

export interface TextRevealProps {
  text: string
  by?: 'word' | 'letter'

  /** Added to the root element's classes. */
  className?: string
}

export function TextReveal(props: TextRevealProps) {
  const [controller] = useState(() => createTextReveal({ text: props.text, by: props.by }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setBy(props.by), [controller, props.by])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'text-reveal', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="text-reveal" data-us="" ref={root} className={props.className}>
      <span data-slot="sr-only">{state.text}</span>
      {state.parts.map((part) => (
        <span key={part.key} data-slot="text-reveal-part" aria-hidden="true" data-space={part.space ? '' : undefined} style={{ '--i': part.index } as CSSProperties}>{part.text}</span>
      ))}
    </span>
  )
}
