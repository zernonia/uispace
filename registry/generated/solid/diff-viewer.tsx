// Generated from registry/diff-viewer/diff-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDiffViewer } from '@uispace/core/diff-viewer'

export interface DiffViewerProps {
  original: string
  changed: string
  file?: string
  mode?: 'unified' | 'split'
  context?: number

  /** Added to the root element's classes. */
  class?: string
}

export function DiffViewer(props: DiffViewerProps) {
  const controller = createDiffViewer({
    original: props.original,
    changed: props.changed,
    file: props.file,
    mode: props.mode,
    context: props.context,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.original, (value) => controller.setOriginal(value))
  createEffect(() => props.changed, (value) => controller.setChanged(value))
  createEffect(() => props.file, (value) => controller.setFile(value))
  createEffect(() => props.mode, (value) => controller.setMode(value))
  createEffect(() => props.context, (value) => controller.setContext(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'diff-viewer', controller: controller, agent: {'actions':{'unfold':'Open a folded run of unchanged lines: pass its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="diff-viewer" data-us="" ref={root} data-mode={state().split ? 'split' : 'unified'} class={props.class}>
      <header data-slot="diff-viewer-head">
        <b>{state().file}</b>
        <span data-slot="diff-viewer-stats"><ins>{state().added}</ins><del>{state().removed}</del></span>
        <div data-slot="diff-viewer-modes" role="group" aria-label="Layout">
          <button type="button" aria-pressed={state().unified ? 'true' : 'false'} onClick={() => controller.setModeTo('unified')}>Unified</button>
          <button type="button" aria-pressed={state().split ? 'true' : 'false'} onClick={() => controller.setModeTo('split')}>Split</button>
        </div>
      </header>
      <div data-slot="diff-viewer-body" role="region" aria-label="Changes" tabindex="0">
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <div data-slot="diff-viewer-line">
              <Show when={r$().fold} fallback={<>
                <Show when={state().split} fallback={<div data-slot="diff-viewer-row" data-kind={r$().kind}>
                  <span data-slot="diff-viewer-num">{r$().a}</span>
                  <span data-slot="diff-viewer-num">{r$().b}</span>
                  <span data-slot="diff-viewer-sign" aria-hidden="true">{r$().sign}</span>
                  <code>{r$().text}</code>
                </div>}>
                  <div data-slot="diff-viewer-row" data-split="">
                    <span data-slot="diff-viewer-num">{r$().a}</span>
                    <code data-kind={r$().leftKind}>{r$().left}</code>
                    <span data-slot="diff-viewer-num">{r$().b}</span>
                    <code data-kind={r$().rightKind}>{r$().right}</code>
                  </div>
                </Show>
              </>}>
                <button type="button" data-slot="diff-viewer-fold" onClick={() => controller.unfold(r$().at)}>{r$().text}</button>
              </Show>
            </div>
          )}
        </For>
      </div>
    </section>
  )
}
