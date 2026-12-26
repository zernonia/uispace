'use client'
// Generated from registry/typewriter/typewriter.spec.mjs: edit the spec, then run `pnpm generate`.
// Types a phrase, pauses, deletes it and types the next, with a blinking caret.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createTypewriter } from '@uispace/core/typewriter'

export interface TypewriterProps {
  words: string[]

  /** Added to the root element's classes. */
  className?: string
}

export function Typewriter(props: TypewriterProps) {
  const [controller] = useState(() => createTypewriter({ words: props.words }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['span']>(null)

  useEffect(() => controller.setWords(props.words), [controller, props.words])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'typewriter', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <span data-slot="typewriter" data-us="" ref={root} data-typing={state.typing ? '' : undefined} className={props.className}>
      <span data-slot="typewriter-text">{state.text}</span>
      <span data-slot="typewriter-caret" aria-hidden="true"></span>
    </span>
  )
}
