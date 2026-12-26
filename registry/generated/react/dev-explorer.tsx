'use client'
// Generated from registry/dev-explorer/dev-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code explorer: a file tree beside the open file, with its path as a breadcrumb.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createDevExplorer, type FileNode } from '@uispace/core/blocks/dev-explorer'
import { FileTree } from './file-tree'
import { Breadcrumb } from './breadcrumb'
import { CodeBlock } from './code-block'

export interface DevExplorerProps {
  heading?: string
  subheading?: string
  files: FileNode[]
  contents: Record<string, string>
  open?: string
  onSelect?: (event: { id: string; path: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function DevExplorer(props: DevExplorerProps) {
  const [controller] = useState(() => createDevExplorer({ heading: props.heading, subheading: props.subheading, files: props.files, contents: props.contents, open: props.open }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSelect: props.onSelect })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setFiles(props.files), [controller, props.files])
  useEffect(() => controller.setContents(props.contents), [controller, props.contents])
  useEffect(() => controller.setOpen(props.open), [controller, props.open])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dev-explorer', controller: controller, agent: {'actions':{'select':'Open a file: pass its id and its path.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dev-explorer" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="dev-explorer-grid">
        <article data-slot="block-panel" data-panel="files">
          <header data-slot="block-panel-head"><h3>Files</h3></header>
          <FileTree items={state.files} onSelect={($event) => controller.select($event.id, $event.path)} />
        </article>
        <article data-slot="block-panel" data-panel="code">
          <header data-slot="block-panel-head"><h3>{state.filename}</h3></header>
          <Breadcrumb items={state.crumbs} />
          <CodeBlock code={state.code} filename={state.filename} />
        </article>
      </div>
    </section>
  )
}
