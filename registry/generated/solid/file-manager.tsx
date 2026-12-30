// Generated from registry/file-manager/file-manager.spec.mjs: edit the spec, then run `pnpm generate`.
// A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createFileManager, type FileNode, type SendFile } from '@uispace/core/blocks/file-manager'
import { FileTree } from './file-tree'
import { DataList } from './data-list'
import { FileUpload } from './file-upload'

export interface FileManagerProps {
  heading?: string
  subheading?: string
  files: FileNode[]
  send?: SendFile
  onAdd?: (event: { file: File }) => void
  onUpload?: (event: { name: string; file: File; result: unknown }) => void
  onOpen?: (event: { id: string; path: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FileManager(props: FileManagerProps) {
  const controller = createFileManager({
    heading: props.heading,
    subheading: props.subheading,
    files: props.files,
    send: props.send,
    onAdd: (event) => props.onAdd?.(event),
    onUpload: (event) => props.onUpload?.(event),
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.files, (value) => controller.setFiles(value))
  createEffect(() => props.send, (value) => controller.setSend(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-manager', controller: controller, agent: {'actions':{'select':'Show a file’s details: pass its id and its path.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="file-manager" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="file-manager-grid">
        <article data-slot="block-panel" data-panel="files">
          <header data-slot="block-panel-head">
            <h3>Files</h3>
            <span data-slot="block-note">{state().count}</span>
          </header>
          <FileTree items={state().files} onSelect={($event) => controller.select($event.id, $event.path)} />
        </article>
        <div data-slot="file-manager-side">
          <article data-slot="block-panel" data-panel="details">
            <header data-slot="block-panel-head"><h3>Details</h3></header>
            <Show when={state().picked} fallback={<p data-slot="block-note">Pick a file to see its details.</p>}>
              <DataList items={state().details} />
            </Show>
          </article>
          <article data-slot="block-panel" data-panel="upload">
            <header data-slot="block-panel-head"><h3>Upload</h3></header>
            <FileUpload hint="Anything up to 10 MB" send={state().send} onAdd={($event) => controller.added($event.file)} onUpload={($event) => controller.upload($event)} />
          </article>
        </div>
      </div>
    </section>
  )
}
