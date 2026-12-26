'use client'
// Generated from registry/diff-viewer/diff-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code diff in one column or side by side: removed and added lines in red and green, long unchanged runs folded into a bar that opens in place.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDiffViewer } from '@uispace/core/diff-viewer'

export interface DiffViewerProps {
  original: string
  changed: string
  file?: string
  mode?: 'unified' | 'split'
  context?: number

  /** Added to the root element's classes. */
  className?: string
}

export function DiffViewer(props: DiffViewerProps) {
  const [controller] = useState(() => createDiffViewer({ original: props.original, changed: props.changed, file: props.file, mode: props.mode, context: props.context }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setOriginal(props.original), [controller, props.original])
  useEffect(() => controller.setChanged(props.changed), [controller, props.changed])
  useEffect(() => controller.setFile(props.file), [controller, props.file])
  useEffect(() => controller.setMode(props.mode), [controller, props.mode])
  useEffect(() => controller.setContext(props.context), [controller, props.context])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'diff-viewer', controller: controller, agent: {'actions':{'unfold':'Open a folded run of unchanged lines: pass its index.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="diff-viewer" data-us="" ref={root} data-mode={state.split ? 'split' : 'unified'} className={props.className}>
      <header data-slot="diff-viewer-head">
        <b>{state.file}</b>
        <span data-slot="diff-viewer-stats"><ins>{state.added}</ins><del>{state.removed}</del></span>
        <div data-slot="diff-viewer-modes" role="group" aria-label="Layout">
          <button type="button" aria-pressed={state.unified ? 'true' : 'false'} onClick={() => controller.setModeTo('unified')}>Unified</button>
          <button type="button" aria-pressed={state.split ? 'true' : 'false'} onClick={() => controller.setModeTo('split')}>Split</button>
        </div>
      </header>
      <div data-slot="diff-viewer-body" role="region" aria-label="Changes" tabIndex={0}>
        {state.rows.map((r) => (
          <div key={r.id} data-slot="diff-viewer-line">
            {r.fold ? (
              <button type="button" data-slot="diff-viewer-fold" onClick={() => controller.unfold(r.at)}>{r.text}</button>
            ) : (
              <>
                {state.split ? (
                  <div data-slot="diff-viewer-row" data-split="">
                    <span data-slot="diff-viewer-num">{r.a}</span>
                    <code data-kind={r.leftKind}>{r.left}</code>
                    <span data-slot="diff-viewer-num">{r.b}</span>
                    <code data-kind={r.rightKind}>{r.right}</code>
                  </div>
                ) : (
                  <div data-slot="diff-viewer-row" data-kind={r.kind}>
                    <span data-slot="diff-viewer-num">{r.a}</span>
                    <span data-slot="diff-viewer-num">{r.b}</span>
                    <span data-slot="diff-viewer-sign" aria-hidden="true">{r.sign}</span>
                    <code>{r.text}</code>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
