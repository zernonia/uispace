// Generated from registry/json-viewer/json-viewer.spec.mjs: edit the spec, then run `pnpm generate`.
// A JSON tree whose objects and arrays fold and unfold with a turning caret, values coloured by type and folded nodes previewing their size.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createJsonViewer } from '@uispace/core/json-viewer'

export interface JsonViewerProps {
  data: unknown
  expand?: number
  label?: string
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
    <div data-slot="json-viewer" role="tree" aria-label="JSON" ref={root}>
      <For each={state().rows} keyed={(r: any) => r.id}>
        {(r$: () => any) => (
          <div data-slot="json-viewer-row" role={r$().close ? 'none' : 'treeitem'} aria-expanded={r$().branch ? (r$().open ? 'true' : 'false') : undefined} style={{ '--depth': r$().depth, '--i': r$().i }}>
            <Show when={r$().branch} fallback={<span data-slot="json-viewer-spacer"></span>}>
              <button type="button" data-slot="json-viewer-toggle" aria-label={r$().open ? 'Fold' : 'Unfold'} data-open={r$().open ? '' : undefined} onClick={() => controller.toggle(r$().path)}></button>
            </Show>
            <Show when={r$().key}>
              <span data-slot="json-viewer-key">{r$().key}:</span>
            </Show>
            <span data-slot="json-viewer-value" data-type={r$().type}>{r$().value}</span>
            <Show when={r$().comma}>
              <span data-slot="json-viewer-comma">,</span>
            </Show>
          </div>
        )}
      </For>
    </div>
  )
}
