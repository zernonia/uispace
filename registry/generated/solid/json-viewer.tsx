// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createJsonViewer } from '@uispace/core/json-viewer'

import { Tree, TreeItem, TreeItemIndicator, TreeItemLabel } from '@ui-sdk/solid/tree'

export interface JsonViewerProps {
  data: unknown
  expand?: number
  label?: string

  /** Added to the root element's classes. */
  class?: string
}

export function JsonViewer(props: JsonViewerProps) {
  const controller = createJsonViewer({
    data: props.data,
    expand: props.expand,
    label: props.label,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.data, (value) => controller.setData(value))
  createEffect(() => props.expand, (value) => controller.setExpand(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'json-viewer', controller: controller, agent: {'actions':{'toggle':'Fold or unfold a node: pass its path.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="json-viewer" data-us="" ref={root} class={props.class}>
      <Tree data-part="json-viewer-tree" aria-label="JSON" mode="none" items={state().items} expanded={state().expanded} onExpandedChange={($value: any) => controller.setExpanded($value)}>
        <For each={state().rows} keyed={(r: any) => r.id}>
          {(r$: () => any) => (
            <TreeItem data-part="json-viewer-row" style={{ '--depth': r$().depth, '--i': r$().i }} value={r$().path}>
              <TreeItemLabel data-part="json-viewer-label">
                <Show when={r$().branch} fallback={<span data-part="json-viewer-spacer"></span>}>
                  <TreeItemIndicator data-part="json-viewer-toggle"></TreeItemIndicator>
                </Show>
                <Show when={r$().key}>
                  <span data-part="json-viewer-key">{r$().key}:</span>
                </Show>
                <span data-part="json-viewer-value" data-type={r$().type}>{r$().value}</span>
                <Show when={r$().comma}>
                  <span data-part="json-viewer-comma">,</span>
                </Show>
              </TreeItemLabel>
              <For each={r$().after} keyed={(c: any) => c.id}>
                {(c$: () => any) => (
                  <div data-part="json-viewer-close" aria-hidden="true" style={{ '--depth': c$().depth }}>
                    <span data-part="json-viewer-value" data-type="close">{c$().value}</span>
                    <Show when={c$().comma}>
                      <span data-part="json-viewer-comma">,</span>
                    </Show>
                  </div>
                )}
              </For>
            </TreeItem>
          )}
        </For>
      </Tree>
    </div>
  )
}
