// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// The file upload as parts: holds the files and their uploads, hands over each one (`add`) and reports each one sent (`upload`). Without a Dropzone, files can be dropped anywhere inside it.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'
import { FileUploadContext } from './file-upload-context'

export interface FileUploadRootProps {
  accept?: string
  maxMb?: number
  hint?: string
  send?: SendFile
  onAdd?: (event: { file: File }) => void
  onUpload?: (event: { name: string; file: File; result: unknown }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function FileUploadRoot(props: FileUploadRootProps) {
  const controller = createFileUpload({
    accept: props.accept,
    maxMb: props.maxMb,
    hint: props.hint,
    send: props.send,
    onAdd: (event) => props.onAdd?.(event),
    onUpload: (event) => props.onUpload?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.accept, (value) => controller.setAccept(value))
  createEffect(() => props.maxMb, (value) => controller.setMaxMb(value))
  createEffect(() => props.hint, (value) => controller.setHint(value))
  createEffect(() => props.send, (value) => controller.setSend(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-upload', controller: controller, agent: {'actions':{'remove':'Remove a file from the list: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <FileUploadContext value={{ controller, state }}>
      <div data-slot="file-upload" data-us="" ref={root} class={props.class}>
        {props.children}
        <input type="file" multiple="" hidden="" data-slot="file-upload-input" tabindex="-1" accept={state().accept} />
      </div>
    </FileUploadContext>
  )
}
