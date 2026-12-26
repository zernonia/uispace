// Generated from registry/file-tree/file-tree.spec.mjs: edit the spec, then run `pnpm generate`.
// Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createFileTree, type FileNode } from '@uispace/core/file-tree'

export interface FileTreeProps {
  items: FileNode[]
  onSelect?: (event: { id: string; path: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FileTree(props: FileTreeProps) {
  const controller = createFileTree({
    items: props.items,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-tree', controller: controller, agent: {'actions':{'choose':'Pick a file: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div role="tree" aria-label="Files" data-slot="file-tree" data-us="" ref={root} class={props.class}>
      <For each={state().rows} keyed={(row: any) => row.id}>
        {(row$: () => any) => (
          <button type="button" role="treeitem" data-slot="file-tree-row" data-id={row$().id} data-kind={row$().folder ? 'folder' : 'file'} data-ext={row$().ext} aria-expanded={row$().folder ? (row$().open ? 'true' : 'false') : undefined} aria-selected={row$().selected ? 'true' : 'false'} tabindex={row$().tabindex} onClick={() => controller.choose(row$().id)} style={{ '--depth': row$().depth }}>
            <span data-slot="file-tree-icon" aria-hidden="true"></span>
            <span data-slot="file-tree-name">{row$().name}</span>
          </button>
        )}
      </For>
    </div>
  )
}
