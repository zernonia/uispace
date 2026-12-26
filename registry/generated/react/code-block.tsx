'use client'
// Generated from registry/code-block/code-block.spec.mjs: edit the spec, then run `pnpm generate`.
// Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createCodeBlock } from '@uispace/core/code-block'

export interface CodeBlockProps {
  code: string
  filename?: string
  highlight?: string
  onCopied?: (event: { code: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function CodeBlock(props: CodeBlockProps) {
  const [controller] = useState(() => createCodeBlock({ code: props.code, filename: props.filename, highlight: props.highlight }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCopy: props.onCopied })
  })
  useEffect(() => controller.setCode(props.code), [controller, props.code])
  useEffect(() => controller.setFilename(props.filename), [controller, props.filename])
  useEffect(() => controller.setHighlight(props.highlight), [controller, props.highlight])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'code-block', controller: controller, agent: {'actions':{'toggleExpand':'Unfold a long block, or fold it again.','copy':'Copy the code to the clipboard.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="code-block" data-us="" ref={root} data-clipped={state.clipped ? '' : undefined} className={props.className}>
      <figcaption data-slot="code-block-head">
        <span data-slot="code-block-name">{state.filename}</span>
        <button type="button" data-slot="code-block-copy" aria-label={state.copied ? 'Copied' : 'Copy code'} data-copied={state.copied ? '' : undefined} onClick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      </figcaption>
      <pre data-slot="code-block-pre" tabIndex={0}>
        <code>
          {state.lines.map((line) => (
            <span key={line.n} data-slot="code-block-line" data-marked={line.marked ? '' : undefined}>
              <span data-slot="code-block-number" aria-hidden="true">{line.n}</span>
              <span data-slot="code-block-text">{line.text}</span>
            </span>
          ))}
        </code>
      </pre>
      {state.long ? (
        <button type="button" data-slot="code-block-more" onClick={() => controller.toggleExpand()}>{state.expanded ? 'Show less' : 'Show more'}</button>
      ) : null}
    </figure>
  )
}
