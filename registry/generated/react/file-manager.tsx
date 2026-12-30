'use client'
// Generated from registry/file-manager/file-manager.spec.mjs: edit the spec, then run `pnpm generate`.
// A file manager: the tree, details of the file picked, and an upload area whose files join an Uploads folder.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function FileManager(props: FileManagerProps) {
  const [controller] = useState(() => createFileManager({ heading: props.heading, subheading: props.subheading, files: props.files, send: props.send }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onAdd: props.onAdd, onUpload: props.onUpload, onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setFiles(props.files), [controller, props.files])
  useEffect(() => controller.setSend(props.send), [controller, props.send])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'file-manager', controller: controller, agent: {'actions':{'select':'Show a file’s details: pass its id and its path.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="file-manager" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="file-manager-grid">
        <article data-slot="block-panel" data-panel="files">
          <header data-slot="block-panel-head">
            <h3>Files</h3>
            <span data-slot="block-note">{state.count}</span>
          </header>
          <FileTree items={state.files} onSelect={($event) => controller.select($event.id, $event.path)} />
        </article>
        <div data-slot="file-manager-side">
          <article data-slot="block-panel" data-panel="details">
            <header data-slot="block-panel-head"><h3>Details</h3></header>
            {state.picked ? (
              <DataList items={state.details} />
            ) : (
              <p data-slot="block-note">Pick a file to see its details.</p>
            )}
          </article>
          <article data-slot="block-panel" data-panel="upload">
            <header data-slot="block-panel-head"><h3>Upload</h3></header>
            <FileUpload hint="Anything up to 10 MB" send={state.send} onAdd={($event) => controller.added($event.file)} onUpload={($event) => controller.upload($event)} />
          </article>
        </div>
      </div>
    </section>
  )
}
