'use client'
// Generated from registry/dev-playground/dev-playground.spec.mjs: edit the spec, then run `pnpm generate`.
// A code playground: the file beside a terminal; Run plays the output into the terminal.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function DevPlayground(props: DevPlaygroundProps) {
  const [controller] = useState(() => createDevPlayground({ heading: props.heading, subheading: props.subheading, code: props.code, filename: props.filename, output: props.output }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRun: props.onRun })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setCode(props.code), [controller, props.code])
  useEffect(() => controller.setFilename(props.filename), [controller, props.filename])
  useEffect(() => controller.setOutput(props.output), [controller, props.output])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dev-playground', controller: controller, agent: {'actions':{'run':'Run the code and play its output into the terminal.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dev-playground" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dev-playground-grid">
        <article data-slot="block-panel" data-panel="code">
          <header data-slot="block-panel-head">
            <h3>Editor</h3>
            <button type="button" data-slot="button" data-variant="solid" disabled={state.running} onClick={() => controller.run()}>{state.runLabel}</button>
          </header>
          <CodeBlock code={state.code} filename={state.filename} />
        </article>
        <article data-slot="block-panel" data-panel="output">
          <header data-slot="block-panel-head"><h3>Output</h3></header>
          <Terminal heading="zsh — playground" lines={state.lines} />
          {state.empty ? (
            <p data-slot="block-note">Press Run to see the output.</p>
          ) : null}
        </article>
      </div>
    </section>
  )
}
