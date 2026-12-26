'use client'
// Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A terminal window that types out commands and prints their output line by line, with a blinking cursor.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createTerminal, type TerminalLine } from '@uispace/core/terminal'

export interface TerminalProps {
  lines: TerminalLine[]
  heading?: string

  /** Added to the root element's classes. */
  className?: string
}

export function Terminal(props: TerminalProps) {
  const [controller] = useState(() => createTerminal({ lines: props.lines, heading: props.heading }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'terminal', controller: controller, agent: {'actions':{'replay':'Play the terminal session again from the start.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="terminal" data-us="" ref={root} data-done={state.done ? '' : undefined} className={props.className}>
      <div data-slot="terminal-bar">
        <span data-slot="terminal-dots" aria-hidden="true"></span>
        <span data-slot="terminal-title">{state.title}</span>
        <button type="button" data-slot="terminal-replay" aria-label="Replay" onClick={() => controller.replay()}>↻</button>
      </div>
      <div data-slot="terminal-body" role="log" aria-live="polite">
        {state.rows.map((row) => (
          <div key={row.id} data-slot="terminal-line" data-kind={row.kind} data-typing={row.typing ? '' : undefined}>{row.text}</div>
        ))}
        {state.done ? (
          <div data-slot="terminal-line" data-kind="command" data-typing=""></div>
        ) : null}
      </div>
    </div>
  )
}
