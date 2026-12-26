// Generated from registry/code-block/code-block.spec.mjs: edit the spec, then run `pnpm generate`.
// Code with a file name, line numbers, highlighted lines and a copy button; long blocks fold with Show more.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCodeBlock } from '@uispace/core/code-block'

export interface CodeBlockProps {
  code: string
  filename?: string
  highlight?: string
  onCopied?: (event: { code: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CodeBlock(props: CodeBlockProps) {
  const controller = createCodeBlock({
    code: props.code,
    filename: props.filename,
    highlight: props.highlight,
    onCopy: (event) => props.onCopied?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['figure']

  createEffect(() => props.code, (value) => controller.setCode(value))
  createEffect(() => props.filename, (value) => controller.setFilename(value))
  createEffect(() => props.highlight, (value) => controller.setHighlight(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'code-block', controller: controller, agent: {'actions':{'toggleExpand':'Unfold a long block, or fold it again.','copy':'Copy the code to the clipboard.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <figure data-slot="code-block" data-us="" ref={root} data-clipped={state().clipped ? '' : undefined} class={props.class}>
      <figcaption data-slot="code-block-head">
        <span data-slot="code-block-name">{state().filename}</span>
        <button type="button" data-slot="code-block-copy" aria-label={state().copied ? 'Copied' : 'Copy code'} data-copied={state().copied ? '' : undefined} onClick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      </figcaption>
      <pre data-slot="code-block-pre" tabindex="0">
        <code>
          <For each={state().lines} keyed={(line: any) => line.n}>
            {(line$: () => any) => (
              <span data-slot="code-block-line" data-marked={line$().marked ? '' : undefined}>
                <span data-slot="code-block-number" aria-hidden="true">{line$().n}</span>
                <span data-slot="code-block-text">{line$().text}</span>
              </span>
            )}
          </For>
        </code>
      </pre>
      <Show when={state().long}>
        <button type="button" data-slot="code-block-more" onClick={() => controller.toggleExpand()}>{state().expanded ? 'Show less' : 'Show more'}</button>
      </Show>
    </figure>
  )
}
