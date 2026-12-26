'use client'
// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createJsonViewer } from '@uispace/core/json-viewer'

import { Tree, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/react/tree'

export interface JsonViewerProps {
  data: unknown
  expand?: number
  label?: string

  /** Added to the root element's classes. */
  className?: string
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
    <div data-slot="json-viewer" data-us="" ref={root} className={props.className}>
      <Tree data-part="json-viewer-tree" aria-label="JSON" mode="none" items={state.items} expanded={state.expanded} onExpandedChange={($value: any) => controller.setExpanded($value)}>
        {state.rows.map((r) => (
          <TreeItem key={r.id} data-part="json-viewer-row" style={{ '--depth': r.depth, '--i': r.i } as CSSProperties} value={r.path}>
            <TreeItemLabel data-part="json-viewer-label">
              {r.branch ? (
                <TreeItemIndicator data-part="json-viewer-toggle"></TreeItemIndicator>
              ) : (
                <span data-part="json-viewer-spacer"></span>
              )}
              {r.key ? (
                <span data-part="json-viewer-key">{r.key}:</span>
              ) : null}
              <span data-part="json-viewer-value" data-type={r.type}>{r.value}</span>
              {r.comma ? (
                <span data-part="json-viewer-comma">,</span>
              ) : null}
            </TreeItemLabel>
            {r.after.map((c) => (
              <div key={c.id} data-part="json-viewer-close" aria-hidden="true" style={{ '--depth': c.depth } as CSSProperties}>
                <span data-part="json-viewer-value" data-type="close">{c.value}</span>
                {c.comma ? (
                  <span data-part="json-viewer-comma">,</span>
                ) : null}
              </div>
            ))}
          </TreeItem>
        ))}
      </Tree>
    </div>
  )
}
