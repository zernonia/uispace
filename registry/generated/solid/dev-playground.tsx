// Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
// A code playground: the file beside a terminal; Run plays the output into the terminal.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createDevPlayground, type TerminalLine } from '@uispace/core/blocks/dev-playground'
import { CodeBlock } from './code-block'
import { Terminal } from './terminal'

export interface DevPlaygroundProps {
  heading?: string
  subheading?: string
  code: string
  filename?: string
  output: TerminalLine[]
  onRun?: (event: { runs: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DevPlayground(props: DevPlaygroundProps) {
  const controller = createDevPlayground({
    heading: props.heading,
    subheading: props.subheading,
    code: props.code,
    filename: props.filename,
    output: props.output,
    onRun: (event) => props.onRun?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.code, (value) => controller.setCode(value))
  createEffect(() => props.filename, (value) => controller.setFilename(value))
  createEffect(() => props.output, (value) => controller.setOutput(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-playground', controller: controller, agent: {'actions':{'run':'Run the code and play its output into the terminal.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dev-playground" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dev-playground-grid">
        <article data-slot="block-panel" data-panel="code">
          <header data-slot="block-panel-head">
            <h3>Editor</h3>
            <button type="button" data-slot="button" data-variant="solid" disabled={state().running} onClick={() => controller.run()}>{state().runLabel}</button>
          </header>
          <CodeBlock code={state().code} filename={state().filename} />
        </article>
        <article data-slot="block-panel" data-panel="output">
          <header data-slot="block-panel-head"><h3>Output</h3></header>
          <Terminal heading="zsh — playground" lines={state().lines} />
          <Show when={state().empty}>
            <p data-slot="block-note">Press Run to see the output.</p>
          </Show>
        </article>
      </div>
    </section>
  )
}
