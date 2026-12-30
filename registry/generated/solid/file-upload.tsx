// Generated from registry/file-upload/file-upload.spec.mjs: edit the spec, then run `pnpm generate`.
// A drop zone that lifts and glows as files are dragged over it; each dropped or chosen file goes up with its own progress bar and ends in a tick.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createFileUpload, type SendFile } from '@uispace/core/file-upload'

export interface FileUploadProps {
  accept?: string
  maxMb?: number
  hint?: string
  send?: SendFile
  onAdd?: (event: { file: File }) => void
  onUpload?: (event: { name: string; file: File; result: unknown }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function FileUpload(props: FileUploadProps) {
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
    <div data-slot="file-upload" data-us="" ref={root} class={props.class}>
      <div data-slot="file-upload-zone" data-over={state().over ? '' : undefined}>
        <span data-slot="file-upload-icon" aria-hidden="true"></span>
        <p data-slot="file-upload-prompt">
          <b>Drop files here</b>
          <span>or</span>
          <button type="button" data-slot="file-upload-browse" onClick={() => controller.browse()}>browse</button>
        </p>
        <small>{state().hint}</small>
        <input type="file" multiple="" hidden="" data-slot="file-upload-input" tabindex="-1" accept={state().accept} />
      </div>
      <Show when={state().any}>
        <ul data-slot="file-upload-list" aria-live="polite">
          <For each={state().files} keyed={(f: any) => f.id}>
            {(f$: () => any) => (
              <li data-slot="file-upload-file" data-status={f$().status} style={{ '--pct': f$().pct, '--i': f$().i }}>
                <span data-slot="file-upload-glyph" aria-hidden="true"></span>
                <span data-slot="file-upload-name">
                  <b>{f$().name}</b>
                  <small>{f$().size}{' · '}{f$().note}</small>
                </span>
                <span data-slot="file-upload-bar" aria-hidden="true"></span>
                <button type="button" data-slot="file-upload-remove" aria-label="Remove" onClick={() => controller.remove(f$().id)}>×</button>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  )
}
