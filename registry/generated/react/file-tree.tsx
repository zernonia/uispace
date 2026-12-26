'use client'
// Generated from registry/file-tree/file-tree.spec.mjs: edit the spec, then run `pnpm generate`.
// Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createFileTree, type FileNode } from '@uispace/core/file-tree'

export interface FileTreeProps {
  items: FileNode[]
  onSelect?: (event: { id: string; path: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function FileTree(props: FileTreeProps) {
  const [controller] = useState(() => createFileTree({ items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'file-tree', controller: controller, agent: {'actions':{'choose':'Pick a file: pass its id.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div role="tree" aria-label="Files" data-slot="file-tree" data-us="" ref={root} className={props.className}>
      {state.rows.map((row) => (
        <button key={row.id} type="button" role="treeitem" data-slot="file-tree-row" data-id={row.id} data-kind={row.folder ? 'folder' : 'file'} data-ext={row.ext} aria-expanded={row.folder ? (row.open ? 'true' : 'false') : undefined} aria-selected={row.selected ? 'true' : 'false'} tabIndex={row.tabindex} onClick={() => controller.choose(row.id)} style={{ '--depth': row.depth } as CSSProperties}>
          <span data-slot="file-tree-icon" aria-hidden="true"></span>
          <span data-slot="file-tree-name">{row.name}</span>
        </button>
      ))}
    </div>
  )
}
