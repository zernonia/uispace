// Generated from registry/hero-terminal/hero-terminal.spec.mjs: edit the spec, then run `pnpm generate`.
// A hero with a terminal: the install command types itself out as the section comes into view, and a button copies it.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createHeroTerminal } from '@uispace/core/blocks/hero-terminal'

export interface HeroTerminalProps {
  badge?: string
  title: string
  subtitle?: string
  command: string
  output?: string
  primary?: string
  onCopy?: (event: { command: string }) => void
  onStart?: (event: { command: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function HeroTerminal(props: HeroTerminalProps) {
  const controller = createHeroTerminal({
    badge: props.badge,
    title: props.title,
    subtitle: props.subtitle,
    command: props.command,
    output: props.output,
    primary: props.primary,
    onCopy: (event) => props.onCopy?.(event),
    onStart: (event) => props.onStart?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.badge, (value) => controller.setBadge(value))
  createEffect(() => props.title, (value) => controller.setTitle(value))
  createEffect(() => props.subtitle, (value) => controller.setSubtitle(value))
  createEffect(() => props.command, (value) => controller.setCommand(value))
  createEffect(() => props.output, (value) => controller.setOutput(value))
  createEffect(() => props.primary, (value) => controller.setPrimary(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hero-terminal', controller: controller, agent: {'actions':{'copy':'Copy the install command.','start':'Follow the Get started button.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="hero-terminal" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="hero-terminal-layout">
        <div data-slot="hero-terminal-copy">
          <Show when={state().badge}>
            <p data-slot="hero-terminal-badge">{state().badge}</p>
          </Show>
          <h1>{state().title}</h1>
          <p data-slot="hero-terminal-subtitle">{state().subtitle}</p>
          <button type="button" data-slot="button" data-variant="solid" onClick={() => controller.start()}>{state().primary}</button>
        </div>
        <div data-slot="hero-terminal-window">
          <div data-slot="hero-terminal-bar" aria-hidden="true"><i></i><i></i><i></i><span>zsh</span></div>
          <div data-slot="hero-terminal-line">
            <span data-slot="hero-terminal-prompt" aria-hidden="true">$</span>
            <code>
              <span aria-hidden="true">{state().typed}</span>
              <span data-slot="sr-only">{state().command}</span>
              <span data-slot="hero-terminal-caret" aria-hidden="true" data-done={state().done ? '' : undefined}></span>
            </code>
            <button type="button" data-slot="hero-terminal-copy-button" data-copied={state().copied ? '' : undefined} aria-label={state().copied ? 'Copied' : 'Copy command'} onClick={() => controller.copy()}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </button>
          </div>
          <Show when={state().done && state().output}>
            <p data-slot="hero-terminal-output" aria-hidden="true">{'✓ '}{state().output}</p>
          </Show>
          <span data-slot="sr-only" role="status">{state().copied ? 'Copied to clipboard' : ''}</span>
        </div>
      </div>
    </section>
  )
}
