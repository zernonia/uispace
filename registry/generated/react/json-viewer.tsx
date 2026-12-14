'use client'
// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createJsonViewer } from '@uispace/core/json-viewer'

export interface JsonViewerProps {
  data: unknown
  expand?: number
  label?: string
}

export function JsonViewer(props: JsonViewerProps) {
  const [controller] = useState(() => createJsonViewer({ data: props.data, expand: props.expand, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setData(props.data), [controller, props.data])
  useEffect(() => controller.setExpand(props.expand), [controller, props.expand])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'json-viewer', controller: controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="json-viewer" role="tree" aria-label="JSON" ref={root}>
      {state.rows.map((r) => (
        <div key={r.id} data-slot="json-viewer-row" role={r.close ? 'none' : 'treeitem'} aria-expanded={r.branch ? (r.open ? 'true' : 'false') : undefined} style={{ '--depth': r.depth, '--i': r.i } as CSSProperties}>
          {r.branch ? (
            <button type="button" data-slot="json-viewer-toggle" aria-label={r.open ? 'Fold' : 'Unfold'} data-open={r.open ? '' : undefined} onClick={() => controller.toggle(r.path)}></button>
          ) : (
            <span data-slot="json-viewer-spacer"></span>
          )}
          {r.key ? (
            <span data-slot="json-viewer-key">{r.key}:</span>
          ) : null}
          <span data-slot="json-viewer-value" data-type={r.type}>{r.value}</span>
          {r.comma ? (
            <span data-slot="json-viewer-comma">,</span>
          ) : null}
        </div>
      ))}
    </div>
  )
}
