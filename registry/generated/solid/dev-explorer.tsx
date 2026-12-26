// Generated from registry/dev-explorer/dev-explorer.spec.mjs: edit the spec, then run `pnpm generate`.
// A code explorer: a file tree beside the open file, with its path as a breadcrumb.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function DevExplorer(props: DevExplorerProps) {
  const controller = createDevExplorer({
    heading: props.heading,
    subheading: props.subheading,
    files: props.files,
    contents: props.contents,
    open: props.open,
    onSelect: (event) => props.onSelect?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.files, (value) => controller.setFiles(value))
  createEffect(() => props.contents, (value) => controller.setContents(value))
  createEffect(() => props.open, (value) => controller.setOpen(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dev-explorer', controller: controller, agent: {'actions':{'select':'Open a file: pass its id and its path.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dev-explorer" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="dev-explorer-grid">
        <article data-slot="block-panel" data-panel="files">
          <header data-slot="block-panel-head"><h3>Files</h3></header>
          <FileTree items={state().files} onSelect={($event) => controller.select($event.id, $event.path)} />
        </article>
        <article data-slot="block-panel" data-panel="code">
          <header data-slot="block-panel-head"><h3>{state().filename}</h3></header>
          <Breadcrumb items={state().crumbs} />
          <CodeBlock code={state().code} filename={state().filename} />
        </article>
      </div>
    </section>
  )
}
