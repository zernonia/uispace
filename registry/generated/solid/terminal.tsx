// Generated from registry/terminal/terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A terminal window that types out commands and prints their output line by line, with a blinking cursor.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createTerminal, type TerminalLine } from '@uispace/core/terminal'

export interface TerminalProps {
  lines: TerminalLine[]
  heading?: string

  /** Added to the root element's classes. */
  class?: string
}

export function Terminal(props: TerminalProps) {
  const controller = createTerminal({
    lines: props.lines,
    heading: props.heading,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.heading, (value) => controller.setHeading(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'terminal', controller: controller, agent: {'actions':{'replay':'Play the terminal session again from the start.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="terminal" data-us="" ref={root} data-done={state().done ? '' : undefined} class={props.class}>
      <div data-slot="terminal-bar">
        <span data-slot="terminal-dots" aria-hidden="true"></span>
        <span data-slot="terminal-title">{state().title}</span>
        <button type="button" data-slot="terminal-replay" aria-label="Replay" onClick={() => controller.replay()}>↻</button>
      </div>
      <div data-slot="terminal-body" role="log" aria-live="polite">
        <For each={state().rows} keyed={(row: any) => row.id}>
          {(row$: () => any) => (
            <div data-slot="terminal-line" data-kind={row$().kind} data-typing={row$().typing ? '' : undefined}>{row$().text}</div>
          )}
        </For>
        <Show when={state().done}>
          <div data-slot="terminal-line" data-kind="command" data-typing=""></div>
        </Show>
      </div>
    </div>
  )
}
